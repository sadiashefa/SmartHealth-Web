// Firebase configuration - CLIENT SIDE ONLY
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Firebase configuration for client-side (browser) usage
const firebaseConfig = {
  apiKey: "AIzaSyAes54Ncb1zcVhF3alfYqBVWSo4AtE_qUY",
  authDomain: "healthcare-algorix.firebaseapp.com",
  projectId: "healthcare-algorix",
  storageBucket: "healthcare-algorix.appspot.com",
  messagingSenderId: "564281752475",
  appId: "1:564281752475:web:e9e0bdec3f5c094cf7cbf0",
  measurementId: "G-MWVC2KXXXX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
