/**
 * TINTU SIMON & EDISON BENJAMIN LUXURY CHRISTIAN WEDDING
 * Live Guest Wishes Wall — Firebase Realtime Database
 * All wishes are shared in real-time across all visitors.
 */

const WishesManager = (function () {

  /* ------------------------------------------------------------------
     FIREBASE CONFIGURATION
     ------------------------------------------------------------------ */
  const firebaseConfig = {
    apiKey: "AIzaSyA4hE9c5FqcYyHzs7nPtYbf60zYJTdbB4o",
    authDomain: "tintu-edison-wedding.firebaseapp.com",
    databaseURL: "https://tintu-edison-wedding-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "tintu-edison-wedding",
    storageBucket: "tintu-edison-wedding.firebasestorage.app",
    messagingSenderId: "872484525941",
    appId: "1:872484525941:web:d3f4095d7e842f1640e53c",
    measurementId: "G-D7J4CMM883"
  };

  let db = null;
  let wishesRef = null;
  let useLocalFallback = false;

  /* ------------------------------------------------------------------
     INIT
     ------------------------------------------------------------------ */
  function init() {
    // Try to initialise Firebase
    try {
      if (typeof firebase !== 'undefined') {
        if (!firebase.apps.length) {
          firebase.initializeApp(FIREBASE_CONFIG);
        }
        db = firebase.database();
        wishesRef = db.ref('wishes');

        // Listen for real-time updates from ALL guests
        wishesRef.orderByChild('timestamp').on('value', (snapshot) => {
          const data = snapshot.val();
          const wishes = [];
          if (data) {
            Object.entries(data).forEach(([key, val]) => {
              wishes.push({ id: key, ...val });
            });
            // Newest first
            wishes.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
          }
          renderWishes(wishes);
        });

      } else {
        console.warn('Firebase SDK not loaded — using local fallback.');
        useLocalFallback = true;
        renderWishes(getLocalWishes());
      }
    } catch (err) {
      console.warn('Firebase init error:', err);
      useLocalFallback = true;
      renderWishes(getLocalWishes());
    }

    // Form submit handler
    const form = document.getElementById('wish-submit-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const nameInput = document.getElementById('wish-name-input');
        const msgInput = document.getElementById('wish-message-input');

        const name = nameInput ? nameInput.value.trim() : '';
        const msg = msgInput ? msgInput.value.trim() : '';
        if (!name || !msg) return;

        addWish(name, msg);

        if (nameInput) nameInput.value = '';
        if (msgInput) msgInput.value = '';

        triggerGoldConfetti();
      });
    }
  }

  /* ------------------------------------------------------------------
     ADD A WISH
     ------------------------------------------------------------------ */
  function addWish(name, message) {
    const wish = {
      name: name,
      message: message,
      timestamp: Date.now(),
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      reactions: { '💖': 0, '🙏': 0, '🕊️': 0, '💐': 0 }
    };

    if (!useLocalFallback && wishesRef) {
      wishesRef.push(wish).catch(err => {
        console.warn('Firebase write failed, saving locally:', err);
        saveLocalWish(wish);
        renderWishes(getLocalWishes());
      });
      // Real-time listener above will re-render automatically
    } else {
      saveLocalWish(wish);
      renderWishes(getLocalWishes());
    }
  }

  /* ------------------------------------------------------------------
     ADD REACTION
     ------------------------------------------------------------------ */
  function addReaction(wishId, emoji) {
    if (!useLocalFallback && db) {
      const reactionRef = db.ref(`wishes/${wishId}/reactions/${encodeEmoji(emoji)}`);
      reactionRef.transaction(current => (current || 0) + 1);
    } else {
      const wishes = getLocalWishes();
      const wish = wishes.find(w => w.id === wishId);
      if (wish) {
        if (!wish.reactions) wish.reactions = {};
        wish.reactions[emoji] = (wish.reactions[emoji] || 0) + 1;
        localStorage.setItem('tintu_edison_wishes_local', JSON.stringify(wishes));
        renderWishes(wishes);
      }
    }
  }

  /* ------------------------------------------------------------------
     RENDER
     ------------------------------------------------------------------ */
  function renderWishes(wishes) {
    const container = document.getElementById('wishes-masonry-container');
    if (!container) return;

    container.innerHTML = '';

    if (!wishes || wishes.length === 0) {
      container.innerHTML = `
        <div style="grid-column:1/-1; text-align:center; padding: 60px 20px; color: var(--text-muted);">
          <div style="font-size: 2.5rem; margin-bottom: 16px;">🙏</div>
          <p style="font-family: var(--font-serif); font-size: 1.1rem; font-style: italic;">
            Be the first to leave your blessings for Tintu &amp; Edison Benjamine!
          </p>
        </div>`;
      return;
    }

    wishes.forEach(w => {
      const reactions = w.reactions || {};
      // Firebase stores emoji keys encoded; decode for display
      const r = {
        '💖': reactions['💖'] || reactions[encodeEmoji('💖')] || 0,
        '🙏': reactions['🙏'] || reactions[encodeEmoji('🙏')] || 0,
        '🕊️': reactions['🕊️'] || reactions[encodeEmoji('🕊️')] || 0,
        '💐': reactions['💐'] || reactions[encodeEmoji('💐')] || 0,
      };

      const card = document.createElement('div');
      card.className = 'wish-card glass-card';
      card.innerHTML = `
        <div class="wish-header">
          <span class="wish-author-name">${escapeHtml(w.name)}</span>
          <span class="wish-date">${escapeHtml(w.date || '')}</span>
        </div>
        <p class="wish-body-text">"${escapeHtml(w.message)}"</p>
        <div class="wish-reactions">
          <button class="reaction-btn" onclick="WishesManager.react('${w.id}', '💖')">💖 ${r['💖']}</button>
          <button class="reaction-btn" onclick="WishesManager.react('${w.id}', '🙏')">🙏 ${r['🙏']}</button>
          <button class="reaction-btn" onclick="WishesManager.react('${w.id}', '🕊️')">🕊️ ${r['🕊️']}</button>
          <button class="reaction-btn" onclick="WishesManager.react('${w.id}', '💐')">💐 ${r['💐']}</button>
        </div>
      `;
      container.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------
     LOCAL FALLBACK HELPERS (for offline / before Firebase setup)
     ------------------------------------------------------------------ */
  function getLocalWishes() {
    try {
      return JSON.parse(localStorage.getItem('tintu_edison_wishes_local') || '[]');
    } catch { return []; }
  }

  function saveLocalWish(wish) {
    const wishes = getLocalWishes();
    wish.id = 'local_' + Date.now();
    wishes.unshift(wish);
    localStorage.setItem('tintu_edison_wishes_local', JSON.stringify(wishes));
  }

  /* ------------------------------------------------------------------
     UTILITIES
     ------------------------------------------------------------------ */
  function encodeEmoji(emoji) {
    // Firebase keys can't contain certain chars — encode emoji codepoints
    return emoji.split('').map(c => c.codePointAt(0).toString(16)).join('_');
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.innerText = text || '';
    return div.innerHTML;
  }

  // Golden celebratory confetti animation
  function triggerGoldConfetti() {
    const colors = ['#D4AF37', '#FFF3C4', '#AA771C', '#FAF7F2', '#2A684C'];
    for (let i = 0; i < 50; i++) {
      const piece = document.createElement('div');
      piece.style.cssText = `
        position:fixed; z-index:99999; pointer-events:none;
        width:${Math.random() * 10 + 6}px; height:${Math.random() * 8 + 4}px;
        background:${colors[Math.floor(Math.random() * colors.length)]};
        left:${Math.random() * 100}vw; top:-20px; border-radius:2px;
        box-shadow:0 0 6px rgba(212,175,55,0.4);
        transform:rotate(${Math.random() * 360}deg);
        transition:top ${Math.random() * 2 + 2}s cubic-bezier(0.25,1,0.5,1),
                   transform ${Math.random() * 2 + 2}s ease-in-out,
                   opacity 1s ease;
      `;
      document.body.appendChild(piece);
      setTimeout(() => {
        piece.style.top = '100vh';
        piece.style.transform = `rotate(${Math.random() * 720}deg) scale(0.6)`;
        piece.style.opacity = '0';
      }, 20);
      setTimeout(() => piece.parentNode && piece.parentNode.removeChild(piece), 4000);
    }
  }

  return {
    init: init,
    react: addReaction,
    addWishDirectly: addWish,
    triggerConfetti: triggerGoldConfetti
  };
})();
