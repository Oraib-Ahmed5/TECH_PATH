import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type User as FirebaseUser,
} from 'firebase/auth';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, db, googleProvider, isFirebaseConfigured } from '../lib/firebase';

export interface AuthUser {
  uid: string;
  name: string;
  email: string;
  photoURL?: string;
  provider: 'email' | 'google';
}

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = 'techpath_user';

async function syncUserToFirestore(fbUser: FirebaseUser, provider: 'email' | 'google') {
  if (!db) return;
  const userRef = doc(db, 'users', fbUser.uid);
  // merge: true prevents duplicate user profiles while updating lastLogin
  await setDoc(
    userRef,
    {
      uid: fbUser.uid,
      name: fbUser.displayName || fbUser.email?.split('@')[0] || 'Learner',
      email: fbUser.email || '',
      photoURL: fbUser.photoURL || '',
      provider,
      lastLoginAt: serverTimestamp(),
    },
    { merge: true }
  );
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState<boolean>(isFirebaseConfigured);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
      if (fbUser) {
        const provider = fbUser.providerData.some((p) => p.providerId === 'google.com')
          ? 'google'
          : 'email';
        const mapped: AuthUser = {
          uid: fbUser.uid,
          name: fbUser.displayName || fbUser.email?.split('@')[0] || 'Learner',
          email: fbUser.email || '',
          photoURL: fbUser.photoURL || undefined,
          provider,
        };
        setUser(mapped);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(mapped));
      } else {
        setUser(null);
        localStorage.removeItem(STORAGE_KEY);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const loginWithEmail = async (email: string, password: string) => {
    if (!isFirebaseConfigured || !auth) {
      const fallback: AuthUser = {
        uid: `local-${Date.now()}`,
        name: email.split('@')[0],
        email,
        provider: 'email',
      };
      setUser(fallback);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fallback));
      return;
    }

    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      await syncUserToFirestore(cred.user, 'email');
    } catch (err: unknown) {
      const code = (err as { code?: string }).code;
      if (code === 'auth/user-not-found' || code === 'auth/invalid-credential') {
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        await syncUserToFirestore(cred.user, 'email');
      } else {
        throw err;
      }
    }
  };

  const loginWithGoogle = async () => {
    if (!isFirebaseConfigured || !auth || !googleProvider) {
      throw new Error(
        'Firebase is not configured yet. Add your VITE_FIREBASE_* keys to .env.'
      );
    }
    const result = await signInWithPopup(auth, googleProvider);
    await syncUserToFirestore(result.user, 'google');
  };

  const logout = async () => {
    if (isFirebaseConfigured && auth) {
      await signOut(auth);
    }
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, loading, loginWithEmail, loginWithGoogle, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextType {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
