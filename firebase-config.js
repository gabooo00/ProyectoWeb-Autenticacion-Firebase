import { initializeApp } from 'https://www.gstatic.com/firebasejs/12.11.0/firebase-app.js'
import { getAuth } from 'https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js'

const firebaseConfig = {
  apiKey: "AIzaSyDHfMm0oZLyNY4EI6ui6I3unx7kGbQZt7s",
  authDomain: "alcoholproyect.firebaseapp.com",
  projectId: "alcoholproyect",
  storageBucket: "alcoholproyect.firebasestorage.app",
  messagingSenderId: "164447590934",
  appId: "1:164447590934:web:cfe4c2dc7c27bdb3bf7337"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export {app, auth}

console.log("proyecto inicializado")
console.log("Proyecto: ", app.options.projectId);
console.log("App name: ",app.name);
