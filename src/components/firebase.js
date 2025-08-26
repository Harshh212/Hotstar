// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyD-1bKn1swkwp-eUSDlCLvRkhfr8Nyf8j8",
//   authDomain: "hotstarlogin-8f783.firebaseapp.com",
//   projectId: "hotstarlogin-8f783",
//   storageBucket: "hotstarlogin-8f783.firebasestorage.app",
//   messagingSenderId: "373959909844",
//   appId: "1:373959909844:web:5c0f7cacfe931d5e53f641"
// };
const firebaseConfig = {
  apiKey: "AIzaSyAF_Whs0UiYSNjIF95y42-_fpMKIS5-sxI",
  authDomain: "hotstar-212.firebaseapp.com",
  projectId: "hotstar-212",
  storageBucket: "hotstar-212.firebasestorage.app",
  messagingSenderId: "688767623654",
  appId: "1:688767623654:web:c64c522f66d03047653627"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth=getAuth();
