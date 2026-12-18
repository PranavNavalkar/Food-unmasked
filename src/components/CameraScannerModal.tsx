import React, { useState, useRef, useEffect } from 'react';
import { Camera, X, RefreshCw, Check, Upload, AlertCircle, Sparkles, Edit3, QrCode } from 'lucide-react';
import { extractTextFromImage, type OcrProgress } from '../services/ocrService';

interface CameraScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAnalyze: (extractedText: string, productName?: string) => void;
  onSwitchToBarcode?: () => void;
}

type ScanStage = 'stream' | 'preview' | 'ocr_running' | 'editable_result' | 'error';

export const CameraScannerModal: React.FC<CameraScannerModalProps> = ({
  isOpen,
  onClose,
  onAnalyze,
  onSwitchToBarcode,
}) => {
  const [stage, setStage] = useState<ScanStage>('stream');
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [extractedText, setExtractedText] = useState('');
  const [productNameInput, setProductNameInput] = useState('');
  const [ocrProgress, setOcrProgress] = useState<OcrProgress>({ status: '', progress: 0 });
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');

  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Stop camera stream utility
  const stopStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
  };

  // Start camera stream
  const startCamera = async (mode: 'environment' | 'user') => {
    setCameraError(null);
    stopStream();

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Camera access is not supported by this browser. You can upload an image or type ingredients manually.');
      }

      const constraints: MediaStreamConstraints = {
        video: {
          facingMode: { ideal: mode },
          width: { ideal: 1920 },
          height: { ideal: 1080 },
        },
        audio: false,
      };

      const stream = await navigator.mediaDevices.getUserMedia(constraints).catch(async (e) => {
        // Fallback to basic video constraint if ideal 1080p or facingMode fails
        console.warn('Initial camera constraints failed, trying basic video:', e);
        return await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.setAttribute('playsinline', 'true');
        videoRef.current.setAttribute('autoplay', 'true');
        videoRef.current.muted = true;
        try {
          await videoRef.current.play();
        } catch (playErr) {
          console.warn('video.play() warning:', playErr);
        }
      }
      setStage('stream');
    } catch (err: any) {
      console.warn('Camera stream error:', err);
      let msg = 'Unable to access your camera.';
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        msg = 'Camera permission was denied. Please allow camera permissions in your browser or choose "Upload Photo".';
      } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
        msg = 'No camera found on this device. You can upload a photo or type ingredients manually.';
      } else if (window.location.protocol !== 'https:' && window.location.hostname !== 'localhost') {
        msg = 'Camera access requires a secure HTTPS connection. Please check your URL.';
      }
      setCameraError(msg);
      setStage('error');
    }
  };

  // Lifecycle
  useEffect(() => {
    if (isOpen) {
      startCamera(facingMode);
    } else {
      stopStream();
      setStage('stream');
      setCapturedImage(null);
      setExtractedText('');
      setProductNameInput('');
      setCameraError(null);
    }

    return () => {
      stopStream();
    };
  }, [isOpen]);

  const toggleFacingMode = () => {
    const nextMode = facingMode === 'environment' ? 'user' : 'environment';
    setFacingMode(nextMode);
    startCamera(nextMode);
  };

  // Capture frame from video stream
  const handleCapture = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 1280;
    canvas.height = video.videoHeight || 720;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
    setCapturedImage(dataUrl);
    stopStream();
    setStage('preview');
  };

  // Handle local image file upload fallback
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setCapturedImage(reader.result as string);
      stopStream();
      setStage('preview');
    };
    reader.readAsDataURL(file);
  };

  // Run OCR on confirmed image
  const handleConfirmAndRunOCR = async () => {
    if (!capturedImage) return;
    setStage('ocr_running');
    setOcrProgress({ status: 'Starting label OCR engine...', progress: 5 });

    try {
      const { text } = await extractTextFromImage(capturedImage, (p) => {
        setOcrProgress(p);
      });

      if (!text || text.length < 5) {
        throw new Error('We could not read clear text from this label image. You can retake the photo or enter ingredients manually.');
      }

      setExtractedText(text);
      setStage('editable_result');
    } catch (err: any) {
      setCameraError(err.message || 'OCR processing failed. Please enter ingredients manually.');
      setStage('error');
    }
  };

  const handleRetake = () => {
    setCapturedImage(null);
    setExtractedText('');
    startCamera(facingMode);
  };

  const handleSubmitAnalysis = () => {
    if (!extractedText.trim()) return;
    onAnalyze(extractedText, productNameInput.trim() || undefined);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-900/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-soft-xl border border-brand-100 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-brand-100 bg-[#FAFCFA]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-100 text-brand-500 flex items-center justify-center">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-brand-900">Food Label Camera Scanner</h3>
              <p className="text-xs text-brand-900/60">Capture ingredient lists with intelligent OCR</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-brand-900/50 hover:text-brand-900 rounded-full hover:bg-brand-50 transition-colors"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {/* STAGE 1: Live Stream (Styled like Screen 1) */}
          {stage === 'stream' && (
            <div className="flex flex-col items-center">
              <div className="relative w-full aspect-[4/3] max-h-[420px] bg-black rounded-3xl overflow-hidden shadow-inner flex items-center justify-center">
                <video
                  ref={videoRef}
                  playsInline
                  muted
                  autoPlay
                  className="w-full h-full object-cover"
                />

                {/* Top Floating Pill: "Scan QR-code for packaged items" */}
                {onSwitchToBarcode && (
                  <div className="absolute top-4 inset-x-0 flex justify-center z-20">
                    <button
                      type="button"
                      onClick={() => {
                        stopStream();
                        onClose();
                        onSwitchToBarcode();
                      }}
                      className="px-4 py-2 rounded-full bg-[#184426]/90 hover:bg-[#13381F] text-white text-xs font-bold border border-white/20 shadow-soft backdrop-blur-md flex items-center gap-2 transition-transform active:scale-95"
                    >
                      <span>Scan QR-code for packaged items</span>
                      <QrCode className="w-4 h-4 text-emerald-300" />
                    </button>
                  </div>
                )}

                {/* White Corner Brackets Reticle */}
                <div className="absolute inset-8 sm:inset-12 pointer-events-none flex flex-col justify-between p-1 z-10">
                  <div className="flex justify-between">
                    <div className="w-8 h-8 border-t-4 border-l-4 border-white rounded-tl-xl shadow-xs" />
                    <div className="w-8 h-8 border-t-4 border-r-4 border-white rounded-tr-xl shadow-xs" />
                  </div>
                  <div className="flex justify-between">
                    <div className="w-8 h-8 border-b-4 border-l-4 border-white rounded-bl-xl shadow-xs" />
                    <div className="w-8 h-8 border-b-4 border-r-4 border-white rounded-br-xl shadow-xs" />
                  </div>
                </div>

                {/* Bottom Camera Controls Bar inside Camera Frame */}
                <div className="absolute bottom-4 inset-x-6 flex items-center justify-between z-20">
                  {/* Left: Upload / Back button */}
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-11 h-11 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center backdrop-blur-md transition-all active:scale-90"
                    title="Upload Photo from disk"
                  >
                    <Upload className="w-5 h-5" />
                  </button>

                  {/* Center: Large White Circular Shutter Button */}
                  <button
                    type="button"
                    onClick={handleCapture}
                    className="w-16 h-16 rounded-full bg-white border-4 border-black/30 shadow-xl flex items-center justify-center hover:scale-105 active:scale-90 transition-all group"
                    title="Capture Ingredient Photo"
                  >
                    <div className="w-12 h-12 rounded-full bg-white border-2 border-brand-900/20 group-hover:bg-brand-50" />
                  </button>

                  {/* Right: Camera Flip Button */}
                  <button
                    type="button"
                    onClick={toggleFacingMode}
                    className="w-11 h-11 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center backdrop-blur-md transition-all active:scale-90"
                    title="Switch Camera (Front/Rear)"
                  >
                    <RefreshCw className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>
          )}

          {/* STAGE 2: Photo Review & Confirmation */}
          {stage === 'preview' && capturedImage && (
            <div className="flex flex-col items-center">
              <div className="relative w-full aspect-[4/3] max-h-[360px] bg-black/5 rounded-2xl overflow-hidden border border-brand-100 flex items-center justify-center">
                <img
                  src={capturedImage}
                  alt="Captured food label"
                  className="w-full h-full object-contain"
                />
              </div>

              <p className="mt-3 text-xs text-brand-900/70 text-center">
                Is the ingredient text clear and readable? You can retake or proceed with OCR extraction.
              </p>

              <div className="mt-5 flex items-center gap-3 w-full justify-center">
                <button
                  onClick={handleRetake}
                  className="px-5 py-2.5 rounded-xl border border-brand-200 text-brand-900 text-sm font-semibold hover:bg-brand-50 transition-colors flex items-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  Retake Photo
                </button>
                <button
                  onClick={handleConfirmAndRunOCR}
                  className="px-6 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-sm font-bold shadow-soft transition-all flex items-center gap-2"
                >
                  <Check className="w-4 h-4" />
                  Confirm & Extract Text
                </button>
              </div>
            </div>
          )}

          {/* STAGE 3: OCR Running */}
          {stage === 'ocr_running' && (
            <div className="py-12 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-brand-100 text-brand-500 flex items-center justify-center animate-pulse mb-4">
                <Sparkles className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-bold text-brand-900 mb-1">Analyzing Food Label</h4>
              <p className="text-sm text-brand-900/70 mb-6 max-w-sm">
                {ocrProgress.status || 'Extracting printed text using browser OCR engine...'}
              </p>

              {/* Progress bar */}
              <div className="w-full max-w-md bg-brand-100 rounded-full h-3 overflow-hidden p-0.5">
                <div
                  className="bg-brand-500 h-full rounded-full transition-all duration-300"
                  style={{ width: `${Math.max(8, ocrProgress.progress)}%` }}
                />
              </div>
              <span className="mt-2 text-xs font-semibold text-brand-600">
                {ocrProgress.progress}% complete
              </span>
            </div>
          )}

          {/* STAGE 4: Editable OCR Result */}
          {stage === 'editable_result' && (
            <div className="flex flex-col gap-4">
              <div className="p-3 bg-brand-50 border border-brand-200/80 rounded-xl flex items-center gap-2 text-xs text-brand-900">
                <Edit3 className="w-4 h-4 text-brand-500 shrink-0" />
                <span>
                  <strong>Review & Edit:</strong> Please correct any OCR typos or misread characters before analyzing.
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold text-brand-900 uppercase tracking-wider mb-1.5">
                  Product Name (Optional)
                </label>
                <input
                  type="text"
                  value={productNameInput}
                  onChange={(e) => setProductNameInput(e.target.value)}
                  placeholder="e.g. Whole Grain Oat Crackers"
                  className="w-full px-4 py-2.5 rounded-xl border border-brand-200 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm text-brand-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-brand-900 uppercase tracking-wider mb-1.5">
                  Extracted Ingredient List
                </label>
                <textarea
                  rows={6}
                  value={extractedText}
                  onChange={(e) => setExtractedText(e.target.value)}
                  placeholder="Ingredients: Whole wheat flour, cane sugar, palm oil, salt, soy lecithin..."
                  className="w-full p-4 rounded-xl border border-brand-200 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm text-brand-900 font-mono leading-relaxed resize-y"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={handleRetake}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-brand-900/70 hover:text-brand-900 hover:bg-brand-50 transition-colors"
                >
                  ← Scan Again
                </button>
                <button
                  type="button"
                  onClick={handleSubmitAnalysis}
                  disabled={!extractedText.trim()}
                  className="px-6 py-3 rounded-2xl bg-brand-500 hover:bg-brand-600 disabled:opacity-50 text-white font-bold text-sm shadow-soft transition-all flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  Analyse Ingredients
                </button>
              </div>
            </div>
          )}

          {/* STAGE 5: Error / Permission fallback */}
          {stage === 'error' && (
            <div className="py-6 flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center mb-3">
                <AlertCircle className="w-7 h-7" />
              </div>
              <h4 className="text-base font-bold text-brand-900 mb-1">Camera Notice</h4>
              <p className="text-xs text-brand-900/70 max-w-md mb-6 leading-relaxed">
                {cameraError || 'We could not open the camera feed.'}
              </p>

              <div className="w-full max-w-md bg-[#FAFCFA] border border-brand-100 rounded-2xl p-5 text-left mb-6">
                <h5 className="text-xs font-bold text-brand-900 uppercase tracking-wider mb-2">
                  Alternative: Enter Ingredients Manually
                </h5>
                <textarea
                  rows={4}
                  value={extractedText}
                  onChange={(e) => setExtractedText(e.target.value)}
                  placeholder="Paste or type ingredient list here (e.g. Oats, almond milk, honey, citric acid)..."
                  className="w-full p-3 rounded-xl border border-brand-200 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs text-brand-900 font-sans"
                />
                <button
                  onClick={handleSubmitAnalysis}
                  disabled={!extractedText.trim()}
                  className="mt-3 w-full py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 disabled:opacity-50 text-white font-bold text-xs shadow-soft transition-all"
                >
                  Analyse Entered Ingredients
                </button>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="px-4 py-2 rounded-xl border border-brand-200 text-brand-900 text-xs font-semibold hover:bg-brand-50 transition-colors flex items-center gap-1.5"
                >
                  <Upload className="w-3.5 h-3.5 text-brand-500" />
                  Upload Label Image File
                </button>
                <button
                  onClick={() => startCamera(facingMode)}
                  className="px-4 py-2 rounded-xl bg-brand-100 hover:bg-brand-200 text-brand-900 text-xs font-semibold transition-colors flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Retry Camera
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
