import {initializeApp} from "firebase/app";
import {getAuth} from "firebase/auth";
import {getFirestore} from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyAPnmrzOGtnOvw-qjzPXaLDuAMsM6iaIQ8",
    authDomain: "sintex-app.firebaseapp.com",
    projectId: "sintex-app",
    storageBucket: "sintex-app.firebasestorage.app",
    messagingSenderId: "333521754115",
    appId: "1:333521754115:web:58bd59630a41340869d636",
    measurementId: "G-550650G54W"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);