import { initializeApp } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";

// твоя конфигурация
const firebaseConfig = {
  apiKey: "AIzaSyCIUTaxF1MbiXku6iw2vjqXjtI-4pYUQaU",
  authDomain: "trecker-app-808ec.firebaseapp.com",
  projectId: "trecker-app-808ec",
  storageBucket: "trecker-app-808ec.appspot.com",
  messagingSenderId: "228869825023",
  appId: "1:228869825023:web:b5dc6af908890ae5bb07ca",
  measurementId: "G-RCPYP6GYTS",
};

// инициализация
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// слушаем состояние авторизации
onAuthStateChanged(auth, (user) => {
  const usernameEl = document.querySelector(".user-container h3");

  if (user) {
    if (user.displayName) {
      usernameEl.textContent = user.displayName;
    } else {
      usernameEl.textContent = user.email;
    }
  } else {
    usernameEl.textContent = "Guest";
  }
});
