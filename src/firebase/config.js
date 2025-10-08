import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyDbSGycMOgALQp5UyqpV9apYzKlfvEBouw",
  authDomain: "thriftx-1.firebaseapp.com",
  projectId: "thriftx-1",
  storageBucket: "thriftx-1.firebasestorage.app",
  messagingSenderId: "613915889467",
  appId: "1:613915889467:web:b97c3253bc5e1d6a37711e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;