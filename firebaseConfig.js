// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, initializeAuth, getReactNativePersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage"
import { Platform } from 'react-native';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBZWiqebQby1lfdgbOi5CfQGf7i3shCkbA",
  authDomain: "back-room-a323d.firebaseapp.com",
  projectId: "back-room-a323d",
  storageBucket: "back-room-a323d.firebasestorage.app",
  messagingSenderId: "909215446172",
  appId: "1:909215446172:web:616d116bcc42baf80a2959",
  measurementId: "G-11ZB6H80C3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = 
  Platform.OS === "web" || typeof getReactNativePersistence !== "function"
  ? getAuth(app)
  : initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
});
export const db = getFirestore(app);