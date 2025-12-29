// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCWY_6hMM-5CyVXis90P81xUsm1uyLMN5g",
  authDomain: "smart-issue-board-32b9b.firebaseapp.com",
  projectId: "smart-issue-board-32b9b",
  storageBucket: "smart-issue-board-32b9b.appspot.com",
  messagingSenderId: "65465647398",
  appId: "1:65465647398:web:8622d96606f1665812c1e7",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
