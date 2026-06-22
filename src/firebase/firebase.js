import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCU6xb5IPJNe4u9I2zAf_7hvp3yZ9wBjuM",
  authDomain: "beautiq-e6713.firebaseapp.com",
  projectId: "beautiq-e6713",
  storageBucket: "beautiq-e6713.firebasestorage.app",
  messagingSenderId: "853086447169",
  appId: "1:853086447169:web:927bdd6fe0dbe50125c8c0"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;