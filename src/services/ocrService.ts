import { createWorker } from 'tesseract.js';

export interface OcrProgress {
  status: string;
  progress: number;
}

export async function extractTextFromImage(
  imageSource: string | HTMLCanvasElement | Blob,
  onProgress?: (progress: OcrProgress) => void
): Promise<{ text: string; confidence: number }> {
  try {
    const worker = await createWorker('eng', 1, {
      logger: (m: any) => {
        if (onProgress && m.status) {
          const formattedStatus = m.status === 'recognizing text'
            ? 'Analyzing text on food label...'
            : m.status.replace(/_/g, ' ');
          onProgress({
            status: formattedStatus,
            progress: Math.round((m.progress || 0) * 100),
          });
        }
      },
    });

    const ret = await worker.recognize(imageSource);
    await worker.terminate();

    const rawText = ret.data.text.trim();
    const confidence = ret.data.confidence;

    // Basic cleaning to strip excessive newlines while keeping commas and words
    const cleanText = rawText
      .replace(/\r\n/g, ' ')
      .replace(/\n+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    return {
      text: cleanText,
      confidence,
    };
  } catch (error: any) {
    console.error('OCR processing error:', error);
    throw new Error(
      error?.message || 'Could not extract text from this image. Please try retaking in brighter light or enter ingredients manually.'
    );
  }
}
