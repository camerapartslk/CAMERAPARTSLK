// config.js
const firebaseConfig = {
  apiKey: "AIzaSyA4Q-_TjkbgQKEQhZJqVCDOE-pnAERmBDE",
  authDomain: "camerapartslk-90b64.firebaseapp.com",
  projectId: "camerapartslk-90b64",
  storageBucket: "camerapartslk-90b64.firebasestorage.app",
  messagingSenderId: "58896991182",
  appId: "1:58896991182:web:e867eb95b81889ae53619f"
};

// Initialize Firebase
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}
const auth = firebase.auth();
const db = firebase.firestore();

// Admin Configuration
const adminEmail = "hasanduhirunimaadhikari@gmail.com";

// LKR Currency Formatter
const lkrFormatter = new Intl.NumberFormat('en-LK', {
    style: 'currency',
    currency: 'LKR',
});