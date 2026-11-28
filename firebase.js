// firebase.js - conexão do site com o Firebase (Cloud Firestore)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyC37k3dDyRVc0rHMsWq2-lve7sNUvY_52c",
  authDomain: "spotify-projetoweb.firebaseapp.com",
  projectId: "spotify-projetoweb",
  storageBucket: "spotify-projetoweb.firebasestorage.app",
  messagingSenderId: "1048717544947",
  appId: "1:1048717544947:web:e2f774ac6bcb7b0e1b9686"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
