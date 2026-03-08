// ===================================================
// js/firebase-config.js — Shared Firebase ES Module
// ===================================================
import { initializeApp }  from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth }        from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore }   from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getStorage }     from "https://www.gstatic.com/firebasejs/10.12.0/firebase-storage.js";

const firebaseConfig = {
  apiKey:            "AIzaSyDy5mNs1SoTTJH2Z8RaxExunpzj3Flog8A",
  authDomain:        "ecommerce-web-66bdf.firebaseapp.com",
  projectId:         "ecommerce-web-66bdf",
  storageBucket:     "ecommerce-web-66bdf.firebasestorage.app",
  messagingSenderId: "381121910130",
  appId:             "1:381121910130:web:276ad273effb50048539eb"
};

const app     = initializeApp(firebaseConfig);
const auth    = getAuth(app);
const db      = getFirestore(app);
const storage = getStorage(app);

export { app, auth, db, storage };
