// src/firebase.js
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyARk6UXchOL8CQFa4jvqYBCRmJ2Iu1Aq64",
  authDomain: "yoravercafe.firebaseapp.com",
  databaseURL: "https://yoravercafe-default-rtdb.firebaseio.com",
  projectId: "yoravercafe",
  storageBucket: "yoravercafe.firebasestorage.app",
  messagingSenderId: "457368464095",
  appId: "1:457368464095:web:3948ef690c2fd051af976a",
  measurementId: "G-WYDJLPN1JZ"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app); // ✅ This is the Realtime Database instance
