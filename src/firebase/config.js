// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBKocpb42jbDh_r9Pzvn5o5l7rr2rXMhRM",
  authDomain: "hardware-crm.firebaseapp.com",
  projectId: "hardware-crm",
  storageBucket: "hardware-crm.firebasestorage.app",
  messagingSenderId: "556891581089",
  appId: "1:556891581089:web:a9347122e07c93f113dee0"
};

// Initialize Firebase

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;