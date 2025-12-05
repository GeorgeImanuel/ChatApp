import { initializeApp } from "firebase/app";
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp,
  query,
  orderBy,
  onSnapshot,
  CollectionReference,
  DocumentData,
} from "firebase/firestore";
import {
  initializeAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  // @ts-ignore -- Abaikan error merah, fungsi ini ADA di runtime
  getReactNativePersistence 
} from "firebase/auth";
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyAFUs3G-qb-Bi3LKVKhiQKc26hqHpFPA2Y",
  authDomain: "chatapp-88a2d.firebaseapp.com",
  projectId: "chatapp-88a2d",
  storageBucket: "chatapp-88a2d.firebasestorage.app",
  messagingSenderId: "428298803040",
  appId: "1:428298803040:web:6fadf6f82b788c45087005",
  measurementId: "G-DX8VYBEZ80"
};

const app = initializeApp(firebaseConfig);

// --- PERBAIKAN FINAL ---
// Kita wajib menggunakan getReactNativePersistence untuk Firebase versi baru.
// Jika VS Code memberi garis merah, @ts-ignore akan mengabaikannya agar aplikasi tetap jalan.
const auth = initializeAuth(app, {
  // @ts-ignore
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});
// -----------------------

const db = getFirestore(app);

export const messagesCollection = collection(db, "messages") as CollectionReference<DocumentData>;

export {
    auth,
    db,
    collection,
    addDoc,
    serverTimestamp,
    query,
    orderBy,
    onSnapshot,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut,
    onAuthStateChanged
};