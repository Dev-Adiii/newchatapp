import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBW_EvnX51C0D0wctJu7V64LCP_M062SEo",
  authDomain: "newwchatt-8f454.firebaseapp.com",
  projectId: "newwchatt-8f454",
  storageBucket: "newwchatt-8f454.firebasestorage.app",
  messagingSenderId: "731393181852",
  appId: "1:731393181852:web:8e5b9c79859fb005b2c559",
  measurementId: "G-PF73PLPK3Y"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);