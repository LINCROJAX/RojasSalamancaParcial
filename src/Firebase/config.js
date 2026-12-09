// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD9tc-F3LorvxmJ-DtpS-bVlADYMWQxIDU",
  authDomain: "parcial-f7158.firebaseapp.com",
  projectId: "parcial-f7158",
  storageBucket: "parcial-f7158.firebasestorage.app",
  messagingSenderId: "637526800034",
  appId: "1:637526800034:web:9455c1ba3964d5fd5309fb"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
