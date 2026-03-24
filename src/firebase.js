// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCwgUO7OQ-BQlfcQdQ3PIsRWNLWR8I2v38",
  authDomain: "smartlink-411fc.firebaseapp.com",
  projectId: "smartlink-411fc",
  storageBucket: "smartlink-411fc.firebasestorage.app",
  messagingSenderId: "727034913030",
  appId: "1:727034913030:web:afc8c662b1a1b940587e87",
  measurementId: "G-DEHSC2ZX5T"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);