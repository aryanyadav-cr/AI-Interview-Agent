// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "aiinterview-5fcaf.firebaseapp.com",
  projectId: "aiinterview-5fcaf",
  storageBucket: "aiinterview-5fcaf.firebasestorage.app",
  messagingSenderId: "723282822908",
  appId: "1:723282822908:web:655920e7df3900492e7979"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export {auth,provider}