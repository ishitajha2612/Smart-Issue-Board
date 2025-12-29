// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore, serverTimestamp } from "firebase/firestore";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCWY_6hMM-5CyVXis90P81xUsm1uyLMN5g", // replace with process.env.REACT_APP_FIREBASE_API_KEY in production
  authDomain: "smart-issue-board-32b9b.firebaseapp.com", // replace with process.env.REACT_APP_FIREBASE_AUTH_DOMAIN
  projectId: "smart-issue-board-32b9b", // replace with process.env.REACT_APP_FIREBASE_PROJECT_ID
  storageBucket: "smart-issue-board-32b9b.appspot.com", // replace with process.env.REACT_APP_FIREBASE_STORAGE_BUCKET
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID", // replace with process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID
  appId: "YOUR_APP_ID", // replace with process.env.REACT_APP_FIREBASE_APP_ID
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export { serverTimestamp };
