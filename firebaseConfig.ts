import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// ตั้งค่าตามที่กำหนดอย่างเคร่งครัด
const firebaseConfig = {
  apiKey: "AIzaSyCPewVTuC-8Rh6ia3FxtkXDDE--SuCz6SI",
  authDomain: "cockro-network.firebaseapp.com",
  projectId: "cockro-network",
  storageBucket: "cockro-network.firebasestorage.app",
  messagingSenderId: "40603348542",
  appId: "1:40603348542:web:ff89ed88571b0f9355eb6f",
  measurementId: "G-97SGYB1NRB"
};

// Initialize Firebase
// ยืนยันว่า getApps() ถูกนำเข้ามาจาก 'firebase/app'
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

/**
 * สำหรับ Expo SDK 50 ในเครื่องจริง คุณต้องใช้:
 * import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
 * import AsyncStorage from '@react-native-async-storage/async-storage';
 * const auth = initializeAuth(app, { persistence: getReactNativePersistence(AsyncStorage) });
 * 
 * ในที่นี้เราใช้ getAuth เพื่อให้สามารถรันหน้า Preview ได้โดยไม่ Error
 */
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };