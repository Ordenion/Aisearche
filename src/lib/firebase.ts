import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, type Auth } from 'firebase/auth';

export const firebaseCustomToken = String(import.meta.env.FIREBASE_CUSTOM_TOKEN ?? '').trim();
export const hasFirebaseCustomToken = firebaseCustomToken.length > 0;

const firebaseConfig = {
  apiKey: import.meta.env.FIREBASE_API_KEY,
  authDomain: import.meta.env.FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.FIREBASE_APP_ID,
};

const requiredConfigValues = [
  firebaseConfig.apiKey,
  firebaseConfig.authDomain,
  firebaseConfig.projectId,
  firebaseConfig.storageBucket,
  firebaseConfig.messagingSenderId,
  firebaseConfig.appId,
];

const hasPlaceholderValues = requiredConfigValues.some((value) => {
  const normalized = String(value ?? '').toLowerCase();
  return (
    !normalized ||
    normalized.includes('your-') ||
    normalized === '000000000000' ||
    normalized.includes('xxxxxxxx')
  );
});

export const isFirebaseConfigured = !hasPlaceholderValues;

let auth: Auth | null = null;
let googleProvider: GoogleAuthProvider | null = null;

if (isFirebaseConfigured) {
  try {
    const app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    googleProvider = new GoogleAuthProvider();
  } catch {
    auth = null;
    googleProvider = null;
  }
}

export { auth, googleProvider };
