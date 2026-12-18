import React, { useState } from 'react';
import {
  User as UserIcon,
  X,
  Mail,
  Lock,
  Heart,
  AlertTriangle,
  LogOut,
  Save,
  Trash2,
  Check,
  Info
} from 'lucide-react';
import type { UserProfile } from '../types';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  auth,
  isFirebaseConfigured
} from '../services/firebase';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: UserProfile;
  onSaveProfile: (profile: UserProfile) => void;
  onDeleteProfile: () => void;
  currentUser: any;
}

const COMMON_ALLERGIES = [
  'Milk / Dairy',
  'Eggs',
  'Peanuts',
  'Tree Nuts',
  'Wheat / Gluten',
  'Soy',
  'Fish',
  'Crustaceans / Shellfish',
  'Molluscs',
  'Sesame',
  'Sulfites',
  'Mustard',
  'Celery',
];

const DIETARY_CHOICES = [
  'Vegetarian',
  'Vegan',
  'Gluten-Free',
  'Dairy-Free',
  'Low Sodium',
  'Keto',
  'Halal',
  'Kosher',
];

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  profile,
  onSaveProfile,
  onDeleteProfile,
  currentUser,
}) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'auth'>('profile');
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  // Form states
  const [displayName, setDisplayName] = useState(profile.displayName || '');
  const [age, setAge] = useState<number | undefined>(profile.age);
  const [dietary, setDietary] = useState<string[]>(profile.dietaryPreferences || []);
  const [allergies, setAllergies] = useState<string[]>(profile.declaredAllergies || []);
  const [lowSugar, setLowSugar] = useState(profile.nutritionPreferences?.lowSugar || false);
  const [lowSodium, setLowSodium] = useState(profile.nutritionPreferences?.lowSodium || false);
  const [highProtein, setHighProtein] = useState(profile.nutritionPreferences?.highProtein || false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  if (!isOpen) return null;

  const toggleAllergy = (allergy: string) => {
    if (allergies.includes(allergy)) {
      setAllergies(allergies.filter((a) => a !== allergy));
    } else {
      setAllergies([...allergies, allergy]);
    }
  };

  const toggleDietary = (item: string) => {
    if (dietary.includes(item)) {
      setDietary(dietary.filter((d) => d !== item));
    } else {
      setDietary([...dietary, item]);
    }
  };

  const handleSave = () => {
    const updated: UserProfile = {
      ...profile,
      displayName: displayName.trim() || 'Health Explorer',
      age: age ? Number(age) : undefined,
      dietaryPreferences: dietary,
      declaredAllergies: allergies,
      nutritionPreferences: {
        lowSugar,
        lowSodium,
        highProtein,
      },
    };
    onSaveProfile(updated);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFirebaseConfigured || !auth) {
      setAuthError('Firebase Authentication is not configured. Please supply VITE_FIREBASE_API_KEY in your .env file.');
      return;
    }

    setAuthError(null);
    setAuthLoading(true);

    try {
      if (isSignUp) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      setActiveTab('profile');
    } catch (err: any) {
      console.error('Firebase Auth error:', err);
      let msg = err.message || 'Authentication failed.';
      if (err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') {
        msg = 'Invalid email or password.';
      } else if (err.code === 'auth/email-already-in-use') {
        msg = 'An account with this email already exists. Try logging in.';
      } else if (err.code === 'auth/weak-password') {
        msg = 'Password should be at least 6 characters.';
      }
      setAuthError(msg);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    if (auth && isFirebaseConfigured) {
      await signOut(auth);
    }
    setActiveTab('profile');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-900/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-soft-xl border border-brand-100 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-brand-100 bg-[#FAFCFA]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-100 text-brand-500 flex items-center justify-center">
              <UserIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg text-brand-900">
                {currentUser ? 'Your Health Profile' : 'Guest Profile & Preferences'}
              </h3>
              <p className="text-xs text-brand-900/60">
                {currentUser ? `Signed in as ${currentUser.email}` : 'Personalize allergen alerts & dietary preferences'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-brand-900/50 hover:text-brand-900 rounded-full hover:bg-brand-50 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switch */}
        <div className="flex border-b border-brand-100 bg-[#F9FCFA] px-6 pt-2">
          <button
            onClick={() => setActiveTab('profile')}
            className={`pb-2.5 px-3 text-xs font-bold border-b-2 transition-all ${
              activeTab === 'profile'
                ? 'border-brand-500 text-brand-700'
                : 'border-transparent text-brand-900/50 hover:text-brand-900'
            }`}
          >
            Preferences & Allergies
          </button>
          <button
            onClick={() => setActiveTab('auth')}
            className={`pb-2.5 px-3 text-xs font-bold border-b-2 transition-all ${
              activeTab === 'auth'
                ? 'border-brand-500 text-brand-700'
                : 'border-transparent text-brand-900/50 hover:text-brand-900'
            }`}
          >
            {currentUser ? 'Account & Cloud Sync' : 'Login / Create Account'}
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 text-xs text-brand-900">
          {activeTab === 'profile' && (
            <>
              {/* Basic Details */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold text-brand-900 uppercase tracking-wider mb-1">
                    Display Name
                  </label>
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="e.g. Alex Green"
                    className="w-full px-3.5 py-2 rounded-xl border border-brand-200 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs text-brand-900"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-brand-900 uppercase tracking-wider mb-1">
                    Age (Optional)
                  </label>
                  <input
                    type="number"
                    value={age ?? ''}
                    onChange={(e) => setAge(e.target.value ? Number(e.target.value) : undefined)}
                    placeholder="e.g. 28"
                    className="w-full px-3.5 py-2 rounded-xl border border-brand-200 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs text-brand-900"
                  />
                </div>
              </div>

              {/* Declared Allergies */}
              <div className="bg-[#FAFCFA] p-4 rounded-2xl border border-brand-100">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-[11px] font-bold text-brand-900 uppercase tracking-wider flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-500" />
                    Declared Food Allergies
                  </label>
                  <span className="text-[10px] text-brand-900/60">
                    Triggers high-priority scanner warnings
                  </span>
                </div>
                <p className="text-[11px] text-brand-900/70 mb-3 leading-relaxed">
                  Select any ingredients you are allergic to. Whenever you scan a product, the scanner will immediately highlight potential matches.
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {COMMON_ALLERGIES.map((allergy) => {
                    const isSelected = allergies.includes(allergy);
                    return (
                      <button
                        key={allergy}
                        type="button"
                        onClick={() => toggleAllergy(allergy)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                          isSelected
                            ? 'bg-rose-500 text-white shadow-soft-sm'
                            : 'bg-white border border-brand-200 text-brand-900 hover:bg-brand-50'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3" />}
                        {allergy}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dietary Preferences */}
              <div>
                <label className="block text-[11px] font-bold text-brand-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Heart className="w-3.5 h-3.5 text-brand-500" />
                  Dietary Preferences
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {DIETARY_CHOICES.map((choice) => {
                    const isSelected = dietary.includes(choice);
                    return (
                      <button
                        key={choice}
                        type="button"
                        onClick={() => toggleDietary(choice)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                          isSelected
                            ? 'bg-brand-500 text-white shadow-soft-sm'
                            : 'bg-[#FAFCFA] border border-brand-200 text-brand-900 hover:bg-brand-50'
                        }`}
                      >
                        {choice}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Nutrition Preferences */}
              <div className="pt-2 border-t border-brand-100">
                <label className="block text-[11px] font-bold text-brand-900 uppercase tracking-wider mb-2">
                  Nutritional Goals
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <label className="flex items-center gap-2 p-2.5 rounded-xl border border-brand-200 bg-[#FAFCFA] cursor-pointer hover:bg-brand-50 transition-colors">
                    <input
                      type="checkbox"
                      checked={lowSugar}
                      onChange={(e) => setLowSugar(e.target.checked)}
                      className="w-4 h-4 text-brand-500 rounded border-brand-300 focus:ring-brand-500 cursor-pointer"
                    />
                    <span className="font-semibold text-xs">Low Sugar Focus</span>
                  </label>

                  <label className="flex items-center gap-2 p-2.5 rounded-xl border border-brand-200 bg-[#FAFCFA] cursor-pointer hover:bg-brand-50 transition-colors">
                    <input
                      type="checkbox"
                      checked={lowSodium}
                      onChange={(e) => setLowSodium(e.target.checked)}
                      className="w-4 h-4 text-brand-500 rounded border-brand-300 focus:ring-brand-500 cursor-pointer"
                    />
                    <span className="font-semibold text-xs">Low Sodium Focus</span>
                  </label>

                  <label className="flex items-center gap-2 p-2.5 rounded-xl border border-brand-200 bg-[#FAFCFA] cursor-pointer hover:bg-brand-50 transition-colors">
                    <input
                      type="checkbox"
                      checked={highProtein}
                      onChange={(e) => setHighProtein(e.target.checked)}
                      className="w-4 h-4 text-brand-500 rounded border-brand-300 focus:ring-brand-500 cursor-pointer"
                    />
                    <span className="font-semibold text-xs">High Protein Focus</span>
                  </label>
                </div>
              </div>

              <div className="p-3 bg-brand-50/60 rounded-xl border border-brand-100 flex items-start gap-2 text-[11px] text-brand-900/70">
                <Info className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
                <span>
                  Privacy guarantee: No medical diagnosis is stored. Data is used strictly within this app to highlight ingredient alerts for your safety.
                </span>
              </div>
            </>
          )}

          {activeTab === 'auth' && (
            <div className="space-y-4">
              {!isFirebaseConfigured && (
                <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl text-xs text-amber-900 space-y-2">
                  <div className="font-bold flex items-center gap-1.5">
                    <Info className="w-4 h-4 text-amber-600" />
                    Firebase Setup Note
                  </div>
                  <p className="leading-relaxed">
                    Firebase Authentication and Cloud Firestore are fully integrated in code. To connect your live cloud database, add your Firebase keys to your environment file (`.env`).
                  </p>
                  <p className="text-[11px] text-amber-800/80">
                    In the meantime, the application seamlessly stores your profile and scan history locally on this device with zero downtime!
                  </p>
                </div>
              )}

              {currentUser ? (
                <div className="space-y-4">
                  <div className="p-4 bg-[#FAFCFA] border border-brand-100 rounded-2xl space-y-2">
                    <div className="text-xs text-brand-900/60 font-semibold uppercase">Connected Account</div>
                    <div className="text-sm font-extrabold text-brand-900">{currentUser.email}</div>
                    <div className="text-xs text-brand-600 font-medium">✓ Scans are automatically backed up to Cloud Firestore</div>
                  </div>

                  <div className="flex items-center justify-between pt-3">
                    <button
                      onClick={onDeleteProfile}
                      className="px-4 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors flex items-center gap-1.5"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Delete Profile & Data
                    </button>

                    <button
                      onClick={handleSignOut}
                      className="px-4 py-2 rounded-xl border border-brand-200 text-brand-900 text-xs font-semibold hover:bg-brand-50 transition-colors flex items-center gap-1.5"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      Sign Out
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleAuthSubmit} className="space-y-4">
                  <div>
                    <h4 className="font-bold text-sm text-brand-900 mb-1">
                      {isSignUp ? 'Create a Free Account' : 'Sign In with Firebase'}
                    </h4>
                    <p className="text-xs text-brand-900/60">
                      Sync your scan history and declared allergies across all your devices.
                    </p>
                  </div>

                  {authError && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700">
                      {authError}
                    </div>
                  )}

                  <div>
                    <label className="block text-[11px] font-bold text-brand-900 uppercase tracking-wider mb-1">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-brand-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full pl-9 pr-3 py-2 rounded-xl border border-brand-200 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs text-brand-900"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-brand-900 uppercase tracking-wider mb-1">
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-brand-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-9 pr-3 py-2 rounded-xl border border-brand-200 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs text-brand-900"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={authLoading}
                    className="w-full py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 disabled:opacity-50 text-white font-bold text-xs shadow-soft transition-all"
                  >
                    {authLoading ? 'Authenticating...' : isSignUp ? 'Create Account' : 'Sign In'}
                  </button>

                  <div className="text-center text-xs text-brand-900/70 pt-2">
                    {isSignUp ? (
                      <span>
                        Already have an account?{' '}
                        <button
                          type="button"
                          onClick={() => setIsSignUp(false)}
                          className="font-bold text-brand-600 hover:underline"
                        >
                          Sign In
                        </button>
                      </span>
                    ) : (
                      <span>
                        Don't have an account yet?{' '}
                        <button
                          type="button"
                          onClick={() => setIsSignUp(true)}
                          className="font-bold text-brand-600 hover:underline"
                        >
                          Create one free
                        </button>
                      </span>
                    )}
                  </div>
                </form>
              )}
            </div>
          )}
        </div>

        {/* Footer controls */}
        {activeTab === 'profile' && (
          <div className="p-4 border-t border-brand-100 bg-[#FAFCFA] flex items-center justify-between">
            <span className="text-xs text-brand-600 font-semibold">
              {saveSuccess && '✓ Preferences Saved Successfully!'}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-brand-900/70 hover:bg-brand-50 transition-colors"
              >
                Close
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="px-5 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs shadow-soft transition-all flex items-center gap-1.5"
              >
                <Save className="w-3.5 h-3.5" />
                Save Preferences
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
