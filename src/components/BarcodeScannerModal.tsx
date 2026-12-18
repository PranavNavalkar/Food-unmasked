import React, { useState, useRef, useEffect } from 'react';
import { Barcode as BarcodeIcon, X, Play, Square, Search, AlertCircle, Loader2 } from 'lucide-react';
import { BrowserMultiFormatReader } from '@zxing/browser';
import { fetchProductByBarcode } from '../services/openFoodFacts';
import type { ProductAnalysis } from '../types';

interface BarcodeScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onProductFound: (product: ProductAnalysis) => void;
  declaredAllergies?: string[];
}

export const BarcodeScannerModal: React.FC<BarcodeScannerModalProps> = ({
  isOpen,
  onClose,
  onProductFound,
  declaredAllergies = [],
}) => {
  const [isScanning, setIsScanning] = useState(false);
  const [manualBarcode, setManualBarcode] = useState('');
  const [loadingLookup, setLoadingLookup] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const zxingReaderRef = useRef<BrowserMultiFormatReader | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const isComponentActiveRef = useRef(false);

  // Stop scanning and media stream
  const stopScanning = () => {
    setIsScanning(false);
    if (zxingReaderRef.current) {
      try {
        // Stop any active decode loops
        zxingReaderRef.current = null;
      } catch (e) {
        // ignore
      }
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop());
      streamRef.current = null;
    }
  };

  // Process detected barcode
  const handleBarcodeDetected = async (barcodeVal: string) => {
    stopScanning();
    setLoadingLookup(true);
    setErrorMessage(null);

    const result = await fetchProductByBarcode(barcodeVal, declaredAllergies);
    setLoadingLookup(false);

    if (result.found && result.product) {
      onProductFound(result.product);
      onClose();
    } else {
      setErrorMessage(
        result.errorMessage ||
        `Barcode ${barcodeVal} was not found in the Open Food Facts database. Please try another product or scan the label directly.`
      );
    }
  };

  // Start scanning using BarcodeDetector if available, otherwise ZXing
  const startScanning = async () => {
    setErrorMessage(null);
    setIsScanning(true);

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Camera access not supported by this browser. Please enter barcode number below.');
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
        audio: false,
      }).catch(async (e) => {
        console.warn('Initial barcode camera constraint failed, fallback to video: true', e);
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
          console.warn('video.play() barcode warning:', playErr);
        }
      }

      // Check for native BarcodeDetector
      if ('BarcodeDetector' in window) {
        try {
          const barcodeDetector = new (window as any).BarcodeDetector({
            formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128', 'qr_code'],
          });

          const detectFrame = async () => {
            if (!isComponentActiveRef.current || !videoRef.current) return;
            try {
              const barcodes = await barcodeDetector.detect(videoRef.current);
              if (barcodes.length > 0 && barcodes[0].rawValue) {
                handleBarcodeDetected(barcodes[0].rawValue);
                return;
              }
            } catch (err) {
              // Frame scan pass
            }
            if (isComponentActiveRef.current) {
              requestAnimationFrame(detectFrame);
            }
          };

          requestAnimationFrame(detectFrame);
          return;
        } catch (e) {
          console.log('BarcodeDetector fallback to ZXing...');
        }
      }

      // Fallback to ZXing BrowserMultiFormatReader
      const codeReader = new BrowserMultiFormatReader();
      zxingReaderRef.current = codeReader;

      codeReader.decodeFromVideoElement(videoRef.current!, (result) => {
        if (result && isComponentActiveRef.current) {
          handleBarcodeDetected(result.getText());
        }
      });
    } catch (err: any) {
      console.warn('Barcode camera error:', err);
      setIsScanning(false);
      setErrorMessage(
        err.name === 'NotAllowedError'
          ? 'Camera permission was denied. You can enter the barcode number manually below.'
          : err.message || 'Could not start barcode scanner. Please enter the barcode manually.'
      );
    }
  };

  useEffect(() => {
    isComponentActiveRef.current = isOpen;
    if (isOpen) {
      startScanning();
    } else {
      stopScanning();
      setErrorMessage(null);
      setManualBarcode('');
    }

    return () => {
      isComponentActiveRef.current = false;
      stopScanning();
    };
  }, [isOpen]);

  const handleManualLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualBarcode.trim()) return;
    handleBarcodeDetected(manualBarcode.trim());
  };

  const sampleBarcodes = [
    { code: '3017620422003', label: 'Nutella Hazelnut Spread' },
    { code: '5449000000996', label: 'Coca-Cola Standard' },
    { code: '7350083812019', label: 'Oatly Oat Milk Barista' },
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-900/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-soft-xl border border-brand-100 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-brand-100 bg-[#FAFCFA]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-100 text-brand-500 flex items-center justify-center">
              <BarcodeIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-brand-900">Scan Product Barcode</h3>
              <p className="text-xs text-brand-900/60">Live lookup via Open Food Facts database</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-brand-900/50 hover:text-brand-900 rounded-full hover:bg-brand-50 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1 flex flex-col gap-5">
          {/* Camera Frame */}
          <div className="relative w-full aspect-video bg-black rounded-2xl overflow-hidden shadow-inner flex items-center justify-center">
            <video
              ref={videoRef}
              playsInline
              muted
              autoPlay
              className="w-full h-full object-cover"
            />

            {/* Scanning Target Frame */}
            {isScanning && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-64 h-32 border-2 border-brand-400 rounded-xl relative shadow-[0_0_0_9999px_rgba(0,0,0,0.45)]">
                  {/* Laser line animation */}
                  <div className="absolute inset-x-2 h-0.5 bg-gradient-to-r from-transparent via-brand-300 to-transparent animate-bounce opacity-80" />
                  <span className="absolute -bottom-6 inset-x-0 text-center text-[10px] text-white/90 font-medium">
                    Center barcode inside frame
                  </span>
                </div>
              </div>
            )}

            {/* Stop/Start Overlay controls */}
            <div className="absolute bottom-3 right-3 flex items-center gap-2">
              {isScanning ? (
                <button
                  type="button"
                  onClick={stopScanning}
                  className="px-3 py-1.5 rounded-lg bg-black/60 hover:bg-black/80 text-white text-xs font-semibold backdrop-blur-sm flex items-center gap-1.5 transition-colors"
                >
                  <Square className="w-3.5 h-3.5 text-red-400" />
                  Pause Camera
                </button>
              ) : (
                <button
                  type="button"
                  onClick={startScanning}
                  className="px-3 py-1.5 rounded-lg bg-brand-500 hover:bg-brand-600 text-white text-xs font-semibold backdrop-blur-sm flex items-center gap-1.5 transition-colors"
                >
                  <Play className="w-3.5 h-3.5" />
                  Resume Camera
                </button>
              )}
            </div>

            {/* Loading Indicator */}
            {loadingLookup && (
              <div className="absolute inset-0 bg-brand-900/70 backdrop-blur-xs flex flex-col items-center justify-center text-white p-4">
                <Loader2 className="w-8 h-8 text-brand-300 animate-spin mb-2" />
                <p className="text-sm font-semibold">Querying Open Food Facts...</p>
                <p className="text-xs text-white/70">Retrieving ingredients and nutrition</p>
              </div>
            )}
          </div>

          {/* Error Message */}
          {errorMessage && (
            <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl flex items-start gap-2.5 text-xs text-red-800">
              <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
              <div className="leading-relaxed">
                <strong>Product Notice:</strong> {errorMessage}
              </div>
            </div>
          )}

          {/* Manual Barcode Entry Fallback */}
          <div className="bg-[#FAFCFA] border border-brand-100 rounded-2xl p-4">
            <h4 className="text-xs font-bold text-brand-900 uppercase tracking-wider mb-2">
              Manual Barcode Lookup
            </h4>
            <form onSubmit={handleManualLookup} className="flex gap-2">
              <input
                type="text"
                value={manualBarcode}
                onChange={(e) => setManualBarcode(e.target.value)}
                placeholder="Enter 8 or 13-digit barcode (e.g. 7350083812019)"
                className="flex-1 px-3.5 py-2 rounded-xl border border-brand-200 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs text-brand-900 font-mono"
              />
              <button
                type="submit"
                disabled={!manualBarcode.trim() || loadingLookup}
                className="px-4 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 disabled:opacity-50 text-white font-bold text-xs shadow-soft transition-all flex items-center gap-1.5 shrink-0"
              >
                <Search className="w-3.5 h-3.5" />
                Lookup
              </button>
            </form>

            {/* Quick Test Barcodes */}
            <div className="mt-3 pt-3 border-t border-brand-100/80">
              <span className="text-[11px] text-brand-900/60 block mb-1.5">Try sample real barcodes:</span>
              <div className="flex flex-wrap gap-1.5">
                {sampleBarcodes.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => {
                      setManualBarcode(item.code);
                      handleBarcodeDetected(item.code);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-brand-100/70 hover:bg-brand-200 text-brand-900 text-[11px] font-medium transition-colors"
                  >
                    {item.label} ({item.code})
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
