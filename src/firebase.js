import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";

// User's provided Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAEkHztUZDvPItgNlqKi7Rw5qIktC_BttY",
  authDomain: "my-d-system.firebaseapp.com",
  projectId: "my-d-system",
  storageBucket: "my-d-system.firebasestorage.app",
  messagingSenderId: "1089456363450",
  appId: "1:1089456363450:web:ab90239ca6fbe564846f83"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const storage = getStorage(app);
export const auth = getAuth(app);