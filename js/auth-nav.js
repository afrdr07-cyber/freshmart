// js/auth-nav.js — Handles navbar auth state for all pages
import { auth }             from './firebase-config.js';
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { updateCartBadge }  from './cart.js';

export function initNav(prefix = '../') {
  updateCartBadge();

  onAuthStateChanged(auth, user => {
    const link = document.getElementById('auth-link');
    const name = document.getElementById('nav-username');
    if (!link) return;

    if (user) {
      if (name) name.textContent = `👤 ${user.displayName || user.email.split('@')[0]}`;
      link.textContent = 'Logout';
      link.href = '#';
      link.onclick = async e => {
        e.preventDefault();
        await signOut(auth);
        location.href = prefix + 'index.html';
      };
    } else {
      if (name) name.textContent = '';
      link.textContent = 'Login';
      link.href = prefix + 'pages/login.html';
      link.onclick = null;
    }
  });
}
