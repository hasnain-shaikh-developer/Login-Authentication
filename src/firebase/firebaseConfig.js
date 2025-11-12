import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCEsOti_qGfAthlzm8R8eXIyF6ZGt863Ks",
  authDomain: "login--authentication-268e9.firebaseapp.com",
  projectId: "login--authentication-268e9",
  storageBucket: "login--authentication-268e9.appspot.com",
  messagingSenderId: "243851570210",
  appId: "1:243851570210:web:f411ab2575479a1b2cae7b",
  measurementId: "G-PW96VM2HPQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Auth & Firestore
export const auth = getAuth(app);
export const db = getFirestore(app);
