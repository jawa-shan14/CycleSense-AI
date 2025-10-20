import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// TODO: Replace with your Firebase project configuration
// You'll get this from Firebase Console > Project Settings > Your apps > SDK setup and configuration
const firebaseConfig = {
  apiKey: "AIzaSyCOvth5O_XouNXmCXe9nvNLkDWC9QTYHGg",
  authDomain: "cyclesense-ai.firebaseapp.com",
  projectId: "cyclesense-ai",
  storageBucket: "cyclesense-ai.appspot.com",
  messagingSenderId: "27292398359",
  appId: "1:27292398359:web:ff65ce832dff67b854fd52"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);


// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;