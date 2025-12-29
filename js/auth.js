import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  FacebookAuthProvider,
  GithubAuthProvider,
  signInWithPopup,
  RecaptchaVerifier,
  signInWithPhoneNumber
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";


const firebaseConfig = {
  apiKey: "AIzaSyDbb6pxiEjpOCaDt9htKj9udpd7qHTdx4g",
  authDomain: "proyecto-cream.firebaseapp.com",
  projectId: "proyecto-cream",
  storageBucket: "proyecto-cream.firebasestorage.app",
  messagingSenderId: "358348119356",
  appId: "1:358348119356:web:35cfa636884e5992c15239",
  measurementId: "G-S6LE0W2SF7"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// PROVIDERS
const google = new GoogleAuthProvider();
const facebook = new FacebookAuthProvider();
const github = new GithubAuthProvider();

// GOOGLE
document.getElementById("google").onclick = () =>
  signInWithPopup(auth, google);

// FACEBOOK
document.getElementById("facebook").onclick = () =>
  signInWithPopup(auth, facebook);

// GITHUB
document.getElementById("github").onclick = () =>
  signInWithPopup(auth, github);

// PHONE AUTH
window.recaptchaVerifier = new RecaptchaVerifier(auth, "recaptcha", {
  size: "normal"
});

document.getElementById("phoneBtn").onclick = () => {
  const phone = document.getElementById("phone").value;
  signInWithPhoneNumber(auth, phone, window.recaptchaVerifier)
    .then(confirm => {
      const code = prompt("Código SMS:");
      return confirm.confirm(code);
    })
    .then(res => alert(`Bienvenido ${res.user.phoneNumber}`))
    .catch(err => alert(err.message));
};
