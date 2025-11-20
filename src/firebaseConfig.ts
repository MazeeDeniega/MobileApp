import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';


const firebaseConfig = {
  apiKey: "AIzaSyDUwJaMYORxSZHZ1NNIjelrXAxDOHJcy0g",
  authDomain: "activity-1d9ad.firebaseapp.com",
  projectId: "activity-1d9ad",
  storageBucket: "activity-1d9ad.firebasestorage.app",
  messagingSenderId: "1005633212836",
  appId: "1:1005633212836:web:0458b59de2d827552a3131"
};


const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
