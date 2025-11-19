// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDTrDSlmYbu7_i9GrXPzASXwAVqSlc5RD8",
  authDomain: "quotation--app.firebaseapp.com",
  projectId: "quotation--app",
  storageBucket: "quotation--app.firebasestorage.app",
  messagingSenderId: "55522269565",
  appId: "1:55522269565:web:cfefd070ccf2a46e161414"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const storage = getStorage(app);