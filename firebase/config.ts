import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBDf-Xu1JTt4DkPgOLldxuiZHOEj_sX2fU",
  authDomain: "real-estate-app-99453.firebaseapp.com",
  projectId: "real-estate-app-99453",
  storageBucket: "real-estate-app-99453.firebasestorage.app",
  messagingSenderId: "955001910389",
  appId: "1:955001910389:web:f7101ad673f5a31fbeb43c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);