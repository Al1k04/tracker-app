// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-analytics.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  onAuthStateChanged,
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCIUTaxF1MbiXku6iw2vjqXjtI-4pYUQaU",
  authDomain: "trecker-app-808ec.firebaseapp.com",
  projectId: "trecker-app-808ec",
  storageBucket: "trecker-app-808ec.appspot.com",
  messagingSenderId: "228869825023",
  appId: "1:228869825023:web:b5dc6af908890ae5bb07ca",
  measurementId: "G-RCPYP6GYTS",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// input

// submit
const submit = document.getElementById("submit");
submit.addEventListener("click", function (event) {
  event.preventDefault();

  const email = document.getElementById("contact-email").value;
  const password = document.getElementById("contact-password").value;
  signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      alert("Logged in!");
      window.location.href = "index.html";
    })
    .catch((error) => {
      alert(error.message);
    });

  // Проверяем, вошёл ли пользователь и показываем имя
  onAuthStateChanged(auth, (user) => {
    if (user) {
      const usernameEl = document.querySelector(".user-container h3"); // твой <h3>username</h3>
      if (user.displayName) {
        usernameEl.textContent = user.displayName;
      } else {
        usernameEl.textContent = user.email; // если имени нет, показываем email
      }
    }
  });
});
