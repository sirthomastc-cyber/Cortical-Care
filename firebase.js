
/**
 * CORTICAL CARE INVESTMENTS
 * Firebase connection
 * File: firebase.js
 */

import { initializeApp } from
  "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut
} from
  "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  where,
  serverTimestamp
} from
  "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

// Verify configuration
if (!window.CCI?.firebase) {
  throw new Error(
    "Missing Firebase configuration. " +
    "Make sure config.js loads before app.js."
  );
}

// Initialize Firebase application
const app = initializeApp(window.CCI.firebase);

// Initialize customer authentication
const auth = getAuth(app);

// Initialize Firestore cloud database
const db = getFirestore(app);

// Initialize Google sign-in
const googleProvider = new GoogleAuthProvider();

googleProvider.setCustomParameters({
  prompt: "select_account"
});

// Export services for other website files
export {
  app,
  auth,
  db,
  googleProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  collection,
  addDoc,
  getDocs,
  query,
  where,
  serverTimestamp
};
