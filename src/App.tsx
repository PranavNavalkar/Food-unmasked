import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { CameraScannerModal } from './components/CameraScannerModal';
import { BarcodeScannerModal } from './components/BarcodeScannerModal';
import { SampleModal } from './components/SampleModal';
import { AnalysisDashboard } from './components/AnalysisDashboard';
import { IngredientLibraryView } from './components/IngredientLibraryView';
import { ScanHistoryView } from './components/ScanHistoryView';
import { ProfileModal } from './components/ProfileModal';
import { AiChatDrawer } from './components/AiChatDrawer';
import { EatBetterHeader } from './components/EatBetterHeader';
import { TrackFoodDashboard } from './components/TrackFoodDashboard';
import { IdentifiedItemSheet } from './components/IdentifiedItemSheet';
import { BottomNavBar } from './components/BottomNavBar';
import { TrioShowcaseView } from './components/TrioShowcaseView';
import { FactsScanView } from './components/FactsScanView';
import type { ProductAnalysis, UserProfile } from './types';
import { analyzeIngredientsData, matchDeclaredAllergies } from './services/ingredientAnalyzer';
import {
  fetchUserProfile,
  saveUserProfile,
  deleteUserProfile,
  persistScan,
  fetchScanHistory,
  deleteScanRecord,
  clearAllScanRecords,
  onAuthStateChanged,
  auth
} from './services/firebase';
import { Sparkles, Smartphone, LayoutGrid, Globe } from 'lucide-react';

export const App: React.FC = () => {
  // Layout Modes: 'factsscan' (Default: FactsScan Platform), 'eatbetter' (Mobile App), 'showcase' (3-Phone Showcase)
  const [layoutMode, setLayoutMode] = useState<'factsscan' | 'eatbetter' | 'showcase'>('factsscan');

  // Navigation & View State
  const [currentView, setCurrentView] = useState<'scanner' | 'sheet' | 'library' | 'history' | 'dashboard'>('scanner');
  const [activeProduct, setActiveProduct] = useState<ProductAnalysis | null>(null);

  // Modals
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [isBarcodeOpen, setIsBarcodeOpen] = useState(false);
  const [isSampleOpen, setIsSampleOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // User & History State
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    displayName: 'Alex',
    dietaryPreferences: [],
    declaredAllergies: ['Peanuts'],
    nutritionPreferences: {},
  });
  const [scanHistory, setScanHistory] = useState<ProductAnalysis[]>([]);

  // Track Firebase auth state
  useEffect(() => {
    let unsubscribe: any = () => {};
    if (auth) {
      try {
        unsubscribe = onAuthStateChanged(auth, async (user: any) => {
          setCurrentUser(user);
          const prof = await fetchUserProfile(user);
          setUserProfile(prof);
          const history = await fetchScanHistory(user);
          setScanHistory(history);
        });
      } catch (err) {
        console.warn('Auth observer error:', err);
      }
    } else {
      fetchUserProfile(null).then(prof => setUserProfile(prof));
      fetchScanHistory(null).then(h => setScanHistory(h));
    }

    return () => {
      if (typeof unsubscribe === 'function') unsubscribe();
    };
  }, []);

  // When activeProduct changes or declaredAllergies changes, refresh allergen matches
  const refreshProductAllergenMatches = (product: ProductAnalysis, allergies: string[]): ProductAnalysis => {
    const matches = matchDeclaredAllergies(product.parsedIngredients, allergies);
    return {
      ...product,
      allergenMatches: matches,
    };
  };

  // Handlers for analysis
  const handleProductAnalyzed = async (product: ProductAnalysis) => {
    const adjusted = refreshProductAllergenMatches(product, userProfile.declaredAllergies || []);
    setActiveProduct(adjusted);
    if (layoutMode === 'eatbetter') {
      setCurrentView('sheet');
    } else {
      setCurrentView('dashboard');
    }
    await persistScan(adjusted, currentUser);
    const updatedHistory = await fetchScanHistory(currentUser);
    setScanHistory(updatedHistory);
  };

  // OCR or manual text analyze handler
  const handleAnalyzeText = (rawText: string, productName?: string) => {
    const analysis = analyzeIngredientsData(
      productName || 'Scanned Food Item',
      rawText,
      undefined,
      undefined,
      undefined,
      'camera_ocr',
      userProfile.declaredAllergies || []
    );
    handleProductAnalyzed(analysis);
  };

  // Profile save handler
  const handleSaveProfile = async (updated: UserProfile) => {
    setUserProfile(updated);
    await saveUserProfile(updated, currentUser);

    if (activeProduct) {
      setActiveProduct(prev => prev ? refreshProductAllergenMatches(prev, updated.declaredAllergies || []) : null);
    }
  };

  // Profile delete handler
  const handleDeleteProfile = async () => {
    await deleteUserProfile(currentUser);
    setUserProfile({
      displayName: 'Alex',
      dietaryPreferences: [],
      declaredAllergies: [],
      nutritionPreferences: {},
    });
    setIsProfileOpen(false);
  };

  // Scan History deletion
  const handleDeleteScan = async (scanId: string) => {
    await deleteScanRecord(scanId, currentUser);
    setScanHistory(prev => prev.filter(s => s.id !== scanId));
    if (activeProduct?.id === scanId) {
      setActiveProduct(null);
      setCurrentView('history');
    }
  };

  const handleClearHistory = async () => {
    await clearAllScanRecords(currentUser);
    setScanHistory([]);
  };

  const isCurrentProductSaved = Boolean(
    activeProduct && scanHistory.some(s => s.id === activeProduct.id)
  );

  return (
    <div className="min-h-screen bg-[#FAFCFA] text-[#17251B] selection:bg-[#E8F7E9] selection:text-[#168A45]">
      
      {/* 1. TOP VIEW SWITCHER BAR */}
      <div className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-xl border-b border-brand-100 py-2 px-4 shadow-soft-xs">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          
          {/* Left: Quick Portal Brand */}
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-500 animate-pulse" />
            <span className="text-xs font-black tracking-tight text-brand-900 hidden sm:inline">
              Food Unmasked AI
            </span>
          </div>

          {/* Center: View Switcher */}
          <div className="bg-[#F2FAF3] border border-brand-200/80 rounded-full p-1 flex items-center gap-1 shadow-inner">
            <button
              onClick={() => {
                setLayoutMode('factsscan');
                if (currentView === 'sheet') setCurrentView('scanner');
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-black transition-all flex items-center gap-1.5 ${
                layoutMode === 'factsscan'
                  ? 'bg-brand-500 text-white shadow-soft-xs'
                  : 'text-brand-900/60 hover:text-brand-900'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Food Unmasked</span>
            </button>

            <button
              onClick={() => setLayoutMode('eatbetter')}
              className={`px-3 py-1.5 rounded-full text-xs font-black transition-all flex items-center gap-1.5 ${
                layoutMode === 'eatbetter'
                  ? 'bg-[#749E35] text-white shadow-soft-xs'
                  : 'text-brand-900/60 hover:text-brand-900'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Mobile App</span>
            </button>

            <button
              onClick={() => setLayoutMode('showcase')}
              className={`px-3 py-1.5 rounded-full text-xs font-black transition-all flex items-center gap-1.5 ${
                layoutMode === 'showcase'
                  ? 'bg-brand-500 text-white shadow-soft-xs'
                  : 'text-brand-900/60 hover:text-brand-900'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">3-Screens</span>
              <span>Showcase</span>
            </button>
          </div>

          {/* Right: Quick Launch Scanner Button */}
          <button
            onClick={() => setIsBarcodeOpen(true)}
            className="px-3 py-1.5 rounded-full bg-brand-50 hover:bg-brand-100 text-brand-700 text-xs font-black border border-brand-200 transition-colors flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-brand-500" />
            <span className="hidden sm:inline">Quick Scan</span>
          </button>

        </div>
      </div>

      {/* ============================================================ */}
      {/* MODE 1: FACTS-SCAN PLATFORM VIEW (factsscan.com interface) */}
      {/* ============================================================ */}
      {layoutMode === 'factsscan' && (
        <div className="w-full flex flex-col min-h-screen">
          <Navbar
            currentView={currentView}
            onChangeView={(view) => {
              setCurrentView(view);
            }}
            onOpenProfile={() => setIsProfileOpen(true)}
            profile={userProfile}
            currentUser={currentUser}
            historyCount={scanHistory.length}
          />

          <main className="flex-1">
            {currentView === 'scanner' && (
              <FactsScanView
                onOpenLabelScanner={() => setIsCameraOpen(true)}
                onOpenBarcodeScanner={() => setIsBarcodeOpen(true)}
                onSelectProduct={(prod) => {
                  setActiveProduct(prod);
                  setCurrentView('dashboard');
                }}
                onTrySample={() => setIsSampleOpen(true)}
                onOpenLibrary={() => setCurrentView('library')}
              />
            )}

            {currentView === 'dashboard' && activeProduct && (
              <AnalysisDashboard
                product={activeProduct}
                onBack={() => setCurrentView('scanner')}
                onSave={(prod) => persistScan(prod, currentUser)}
                isSaved={isCurrentProductSaved}
              />
            )}

            {currentView === 'library' && (
              <IngredientLibraryView onBack={() => setCurrentView('scanner')} />
            )}

            {currentView === 'history' && (
              <ScanHistoryView
                history={scanHistory}
                onOpenProduct={(prod) => {
                  const adjusted = refreshProductAllergenMatches(prod, userProfile.declaredAllergies || []);
                  setActiveProduct(adjusted);
                  setCurrentView('dashboard');
                }}
                onDeleteScan={handleDeleteScan}
                onClearHistory={handleClearHistory}
                onBack={() => setCurrentView('scanner')}
                isAuthenticated={Boolean(currentUser)}
              />
            )}
          </main>

          <footer className="border-t border-brand-100 bg-white py-8 text-center text-xs text-brand-900/60">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="font-extrabold text-brand-900">Food Unmasked AI • Unmask What You Eat</span>
              <span>Independent Food Science Rating • Open Food Facts Verified</span>
            </div>
          </footer>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODE 2: EAT BETTER MOBILE APP VIEW (Exact layout from image) */}
      {/* ============================================================ */}
      {layoutMode === 'eatbetter' && (
        <div className="w-full bg-[#C8E6CF] py-6 px-4 flex justify-center min-h-[calc(100vh-50px)]">
          <div className="w-full max-w-md bg-[#FAFCFA] flex flex-col relative shadow-2xl rounded-[48px] border-[8px] border-black/90 overflow-hidden min-h-[720px]">
            
            <main className="flex-1 overflow-y-auto pb-24">
              {currentView === 'scanner' && (
                <>
                  <EatBetterHeader
                    onOpenProfile={() => setIsProfileOpen(true)}
                    profile={userProfile}
                  />
                  <TrackFoodDashboard
                    onOpenLabelScanner={() => setIsCameraOpen(true)}
                    onOpenBarcodeScanner={() => setIsBarcodeOpen(true)}
                    onTrySample={() => setIsSampleOpen(true)}
                    onSelectProduct={(prod) => {
                      setActiveProduct(prod);
                      setCurrentView('sheet');
                    }}
                    recentScans={scanHistory}
                  />
                </>
              )}

              {currentView === 'sheet' && activeProduct && (
                <IdentifiedItemSheet
                  product={activeProduct}
                  onBack={() => setCurrentView('scanner')}
                  onOpenDetailedView={() => setCurrentView('dashboard')}
                />
              )}

              {currentView === 'dashboard' && activeProduct && (
                <div className="pt-2">
                  <AnalysisDashboard
                    product={activeProduct}
                    onBack={() => setCurrentView('sheet')}
                    onSave={(prod) => persistScan(prod, currentUser)}
                    isSaved={isCurrentProductSaved}
                  />
                </div>
              )}

              {currentView === 'library' && (
                <div className="pt-4">
                  <IngredientLibraryView onBack={() => setCurrentView('scanner')} />
                </div>
              )}

              {currentView === 'history' && (
                <div className="pt-4">
                  <ScanHistoryView
                    history={scanHistory}
                    onOpenProduct={(prod) => {
                      const adjusted = refreshProductAllergenMatches(prod, userProfile.declaredAllergies || []);
                      setActiveProduct(adjusted);
                      setCurrentView('sheet');
                    }}
                    onDeleteScan={handleDeleteScan}
                    onClearHistory={handleClearHistory}
                    onBack={() => setCurrentView('scanner')}
                    isAuthenticated={Boolean(currentUser)}
                  />
                </div>
              )}
            </main>

            <BottomNavBar
              currentView={currentView}
              onChangeView={(view) => setCurrentView(view)}
              onOpenScanner={() => setIsCameraOpen(true)}
              historyCount={scanHistory.length}
            />
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODE 3: 3-SCREENS SHOWCASE VIEW (Exact 3-phones mockup from image) */}
      {/* ============================================================ */}
      {layoutMode === 'showcase' && (
        <TrioShowcaseView
          onOpenLabelScanner={() => setIsCameraOpen(true)}
          onOpenBarcodeScanner={() => setIsBarcodeOpen(true)}
          onSelectProduct={(prod) => {
            setActiveProduct(prod);
            setLayoutMode('eatbetter');
            setCurrentView('sheet');
          }}
        />
      )}

      {/* Camera OCR Modal (Styled with Screen 1 Elements) */}
      <CameraScannerModal
        isOpen={isCameraOpen}
        onClose={() => setIsCameraOpen(false)}
        onAnalyze={handleAnalyzeText}
        onSwitchToBarcode={() => setIsBarcodeOpen(true)}
      />

      {/* Barcode Scanner Modal */}
      <BarcodeScannerModal
        isOpen={isBarcodeOpen}
        onClose={() => setIsBarcodeOpen(false)}
        onProductFound={handleProductAnalyzed}
        declaredAllergies={userProfile.declaredAllergies}
      />

      {/* Sample Products Modal */}
      <SampleModal
        isOpen={isSampleOpen}
        onClose={() => setIsSampleOpen(false)}
        onSelectSample={handleProductAnalyzed}
      />

      {/* Profile & Allergies Modal */}
      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        profile={userProfile}
        onSaveProfile={handleSaveProfile}
        onDeleteProfile={handleDeleteProfile}
        currentUser={currentUser}
      />

      {/* FactsScan AI Floating Chatbot */}
      <AiChatDrawer currentProduct={activeProduct} />

    </div>
  );
};

export default App;
