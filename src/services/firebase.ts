import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  type User,
  updateProfile as updateAuthProfile
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  deleteDoc,
  collection,
  query,
  getDocs,
  orderBy,
  type Firestore
} from 'firebase/firestore';
import type { UserProfile, ProductAnalysis } from '../types';

// Read config from Vite environment variables
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '',
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
  firebaseConfig.projectId &&
  firebaseConfig.apiKey !== 'YOUR_FIREBASE_API_KEY'
);

let app: FirebaseApp | null = null;
let auth: any = null;
let db: Firestore | null = null;

if (isFirebaseConfigured) {
  try {
    app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
    auth = getAuth(app);
    db = getFirestore(app);
  } catch (err) {
    console.warn('Firebase initialization error:', err);
  }
}

// Fallback local storage keys
const LOCAL_STORAGE_PROFILE_KEY = 'foodlabel_user_profile_guest';
const LOCAL_STORAGE_HISTORY_KEY = 'foodlabel_scan_history';

/**
 * Get current user profile (from Firestore if logged in, or local guest store)
 */
export async function fetchUserProfile(currentUser: User | null): Promise<UserProfile> {
  if (currentUser && db && isFirebaseConfigured) {
    try {
      const userRef = doc(db, 'users', currentUser.uid);
      const snap = await getDoc(userRef);
      if (snap.exists()) {
        return snap.data() as UserProfile;
      }
      // Initial profile
      const newProfile: UserProfile = {
        uid: currentUser.uid,
        email: currentUser.email || '',
        displayName: currentUser.displayName || 'Health Explorer',
        dietaryPreferences: [],
        declaredAllergies: [],
        nutritionPreferences: {},
      };
      await setDoc(userRef, newProfile);
      return newProfile;
    } catch (err) {
      console.error('Error fetching Firestore user profile:', err);
    }
  }

  // Fallback to localStorage
  const saved = localStorage.getItem(LOCAL_STORAGE_PROFILE_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      // ignore
    }
  }

  return {
    displayName: 'Guest Explorer',
    dietaryPreferences: [],
    declaredAllergies: [],
    nutritionPreferences: {},
  };
}

/**
 * Save user profile (to Firestore if logged in, or local guest store)
 */
export async function saveUserProfile(profile: UserProfile, currentUser: User | null): Promise<void> {
  if (currentUser && db && isFirebaseConfigured) {
    const userRef = doc(db, 'users', currentUser.uid);
    await setDoc(userRef, { ...profile, uid: currentUser.uid, email: currentUser.email }, { merge: true });
    if (profile.displayName && auth.currentUser) {
      await updateAuthProfile(auth.currentUser, { displayName: profile.displayName });
    }
    return;
  }

  localStorage.setItem(LOCAL_STORAGE_PROFILE_KEY, JSON.stringify(profile));
}

/**
 * Delete profile
 */
export async function deleteUserProfile(currentUser: User | null): Promise<void> {
  if (currentUser && db && isFirebaseConfigured) {
    const userRef = doc(db, 'users', currentUser.uid);
    await deleteDoc(userRef);
  }
  localStorage.removeItem(LOCAL_STORAGE_PROFILE_KEY);
}

/**
 * Save scan to history
 */
export async function persistScan(scan: ProductAnalysis, currentUser: User | null): Promise<void> {
  // Always update local storage for quick offline access
  try {
    const rawHistory = localStorage.getItem(LOCAL_STORAGE_HISTORY_KEY);
    let list: ProductAnalysis[] = rawHistory ? JSON.parse(rawHistory) : [];
    // Prepend and keep last 50 scans
    list = [scan, ...list.filter(item => item.id !== scan.id)].slice(0, 50);
    localStorage.setItem(LOCAL_STORAGE_HISTORY_KEY, JSON.stringify(list));
  } catch (err) {
    console.error('Error saving scan locally:', err);
  }

  // If Firebase is active and user is logged in, sync to Firestore
  if (currentUser && db && isFirebaseConfigured) {
    try {
      const scanRef = doc(db, 'users', currentUser.uid, 'scans', scan.id);
      await setDoc(scanRef, scan);
    } catch (err) {
      console.error('Error saving scan to Firestore:', err);
    }
  }
}

/**
 * Load scan history
 */
export async function fetchScanHistory(currentUser: User | null): Promise<ProductAnalysis[]> {
  if (currentUser && db && isFirebaseConfigured) {
    try {
      const scansRef = collection(db, 'users', currentUser.uid, 'scans');
      const q = query(scansRef, orderBy('timestamp', 'desc'));
      const querySnapshot = await getDocs(q);
      const items: ProductAnalysis[] = [];
      querySnapshot.forEach((docSnap: any) => {
        items.push(docSnap.data() as ProductAnalysis);
      });
      if (items.length > 0) {
        return items;
      }
    } catch (err) {
      console.warn('Error fetching scans from Firestore, falling back to local storage:', err);
    }
  }

  try {
    const rawHistory = localStorage.getItem(LOCAL_STORAGE_HISTORY_KEY);
    return rawHistory ? JSON.parse(rawHistory) : [];
  } catch (err) {
    return [];
  }
}

/**
 * Delete a scan from history
 */
export async function deleteScanRecord(scanId: string, currentUser: User | null): Promise<void> {
  try {
    const rawHistory = localStorage.getItem(LOCAL_STORAGE_HISTORY_KEY);
    if (rawHistory) {
      const list: ProductAnalysis[] = JSON.parse(rawHistory);
      const updated = list.filter(item => item.id !== scanId);
      localStorage.setItem(LOCAL_STORAGE_HISTORY_KEY, JSON.stringify(updated));
    }
  } catch (err) {
    console.error('Error deleting scan locally:', err);
  }

  if (currentUser && db && isFirebaseConfigured) {
    try {
      const scanRef = doc(db, 'users', currentUser.uid, 'scans', scanId);
      await deleteDoc(scanRef);
    } catch (err) {
      console.error('Error deleting scan from Firestore:', err);
    }
  }
}

/**
 * Clear all scan history
 */
export async function clearAllScanRecords(currentUser: User | null): Promise<void> {
  localStorage.removeItem(LOCAL_STORAGE_HISTORY_KEY);
  if (currentUser && db && isFirebaseConfigured) {
    try {
      const scansRef = collection(db, 'users', currentUser.uid, 'scans');
      const querySnapshot = await getDocs(scansRef);
      for (const d of querySnapshot.docs) {
        await deleteDoc(d.ref);
      }
    } catch (err) {
      console.error('Error clearing Firestore scans:', err);
    }
  }
}

export { auth, db, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged };
