/**
 * TINTU SIMON & EDISON LUXURY CHRISTIAN WEDDING
 * Main Application Orchestrator
 */

window.currentLanguage = 'en';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Subsystems
  CountdownManager.init();
  ParticlesEngine.init();
  GalleryManager.init();
  RSVPManager.init();
  WishesManager.init();

  // 2. Setup Wax Seal & Opening Experience
  setupEnvelopeExperience();

  // 3. Setup Navigation & Scrolling
  setupNavigation();

  // 4. Setup Language Switcher
  setupLanguageSwitcher();

  // 5. Setup Scripture Switcher Tabs
  setupScriptureTabs();

  // 6. Setup Calendar & WhatsApp Sharing
  setupCalendarAndSharing();

  // 7. Setup Scroll-Triggered Reveal Animations
  setupScrollReveal();

  // 8. Setup Audio Player Widget
  setupAudioWidget();
});

/* --------------------------------------------------------------------------
   3D Wedding Card & Wax Seal Opening Logic
   -------------------------------------------------------------------------- */
function setupEnvelopeExperience() {
  const waxBtn = document.getElementById('wax-seal-btn');
  const card3d = document.getElementById('wedding-card-3d');
  const overlay = document.getElementById('envelope-overlay');
  const promptEl = document.querySelector('.touch-to-open-prompt');

  if (!overlay) return;

  let opened = false;

  function openCardInvitation(e) {
    if (opened) return;
    opened = true;

    if (e && e.stopPropagation) {
      e.stopPropagation();
    }

    if (card3d) {
      card3d.classList.add('opening');
    }

    // Play joyful cathedral bell chime & start ambient music
    if (window.WeddingAudioPlayer) {
      WeddingAudioPlayer.playChime();
      setTimeout(() => {
        WeddingAudioPlayer.start();
      }, 900);
    }

    // Trigger celebration confetti as the golden card emerges
    setTimeout(() => {
      if (window.WishesManager && window.WishesManager.triggerConfetti) {
        window.WishesManager.triggerConfetti();
      }
    }, 700);

    // Provide 2.2 seconds for the user to enjoy the complete card opening animation
    setTimeout(() => {
      overlay.classList.add('opened');
      document.body.style.overflow = '';
    }, 2200);
  }

  // Bind clicks directly to the wax seal and the card
  if (waxBtn) {
    waxBtn.addEventListener('click', openCardInvitation);
    waxBtn.addEventListener('touchstart', openCardInvitation, { passive: true });
  }

  if (card3d) {
    card3d.addEventListener('click', openCardInvitation);
    card3d.addEventListener('touchstart', openCardInvitation, { passive: true });
  }

  if (promptEl) {
    promptEl.addEventListener('click', openCardInvitation);
    promptEl.addEventListener('touchstart', openCardInvitation, { passive: true });
  }

  overlay.addEventListener('click', openCardInvitation);

  // Keyboard accessibility (Enter / Space)
  window.addEventListener('keydown', (e) => {
    if (!opened && (e.key === 'Enter' || e.key === ' ')) {
      openCardInvitation(e);
    }
  });
}

/* --------------------------------------------------------------------------
   Navigation & Sticky Header
   -------------------------------------------------------------------------- */
function setupNavigation() {
  const navbar = document.getElementById('navbar');
  const mobileToggle = document.getElementById('mobile-nav-toggle');
  const mobileSidebar = document.getElementById('mobile-sidebar');
  const mobileBackdrop = document.getElementById('mobile-drawer-backdrop');
  const mobileClose = document.getElementById('mobile-drawer-close');
  const mobileNavItems = document.querySelectorAll('.mobile-nav-item');
  const desktopNavLinks = document.querySelectorAll('.nav-link');
  const backToTopBtn = document.getElementById('back-to-top-btn');

  // Open mobile drawer
  function openMobileDrawer() {
    if (mobileSidebar && mobileBackdrop) {
      mobileSidebar.classList.add('open');
      mobileBackdrop.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  // Close mobile drawer
  function closeMobileDrawer() {
    if (mobileSidebar && mobileBackdrop) {
      mobileSidebar.classList.remove('open');
      mobileBackdrop.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  if (mobileToggle) mobileToggle.addEventListener('click', openMobileDrawer);
  if (mobileClose) mobileClose.addEventListener('click', closeMobileDrawer);
  if (mobileBackdrop) mobileBackdrop.addEventListener('click', closeMobileDrawer);

  // Close on item click
  mobileNavItems.forEach(item => {
    item.addEventListener('click', () => {
      closeMobileDrawer();
    });
  });

  // Scroll listener
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    if (scrollY > 50) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }

    if (scrollY > 400) {
      backToTopBtn?.classList.add('visible');
    } else {
      backToTopBtn?.classList.remove('visible');
    }

    // Active nav link highlight for both desktop and mobile
    const sections = document.querySelectorAll('section[id], header[id]');
    sections.forEach(sec => {
      const top = sec.offsetTop - 130;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');

      if (scrollY >= top && scrollY < top + height) {
        desktopNavLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
        mobileNavItems.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  });

  // Back to top click
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* --------------------------------------------------------------------------
   Bilingual Language Switcher (English ⇄ Malayalam)
   -------------------------------------------------------------------------- */
function setupLanguageSwitcher() {
  const langToggleBtn = document.getElementById('lang-toggle-btn');
  const mobileLangToggleBtn = document.getElementById('mobile-lang-toggle-btn');

  function toggle() {
    const nextLang = window.currentLanguage === 'en' ? 'ml' : 'en';
    setLanguage(nextLang);
  }

  if (langToggleBtn) langToggleBtn.addEventListener('click', toggle);
  if (mobileLangToggleBtn) mobileLangToggleBtn.addEventListener('click', toggle);
}

function setLanguage(lang) {
  window.currentLanguage = lang;
  document.body.classList.toggle('lang-ml', lang === 'ml');

  const dict = translations[lang];
  if (!dict) return;

  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = dict[key];
      } else {
        el.innerHTML = dict[key];
      }
    }
  });

  // Update language toggle buttons label (desktop & mobile)
  const langToggleBtn = document.getElementById('lang-toggle-btn');
  const mobileLangToggleBtn = document.getElementById('mobile-lang-toggle-btn');
  const langHtml = `<i class="fa-solid fa-language"></i> <span>${dict.btn_lang}</span>`;
  if (langToggleBtn) langToggleBtn.innerHTML = langHtml;
  if (mobileLangToggleBtn) mobileLangToggleBtn.innerHTML = langHtml;

  // Refresh countdown text
  CountdownManager.refresh();
}

/* --------------------------------------------------------------------------
   Cathedral Scripture Tabs
   -------------------------------------------------------------------------- */
function setupScriptureTabs() {
  const tabs = document.querySelectorAll('.scripture-tab-btn');
  const quoteText = document.getElementById('active-scripture-quote');
  const quoteRef = document.getElementById('active-scripture-ref');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const index = tab.getAttribute('data-scripture');
      const lang = window.currentLanguage || 'en';
      const dict = translations[lang];

      if (quoteText && dict[`scripture_quote_${index}`]) {
        quoteText.innerText = dict[`scripture_quote_${index}`];
      }
      if (quoteRef && dict[`scripture_ref_${index}`]) {
        quoteRef.innerText = dict[`scripture_ref_${index}`];
      }
    });
  });
}

/* --------------------------------------------------------------------------
   Calendar Event Export & WhatsApp Invitation Sharing
   -------------------------------------------------------------------------- */
function setupCalendarAndSharing() {
  // Direct Google Calendar Link Generators
  const googleCalWeddingBtn = document.getElementById('btn-google-cal-wedding');
  const googleCalEngBtn = document.getElementById('btn-google-cal-eng');
  const icsWeddingBtn = document.getElementById('btn-ics-wedding');
  const icsEngBtn = document.getElementById('btn-ics-eng');
  const waShareBtn = document.getElementById('btn-whatsapp-share');

  // Google Calendar URL helper
  function makeGoogleCalUrl(title, details, location, startIso, endIso) {
    const sTime = startIso.replace(/-|:|\.\d+/g, '');
    const eTime = endIso.replace(/-|:|\.\d+/g, '');
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${sTime}/${eTime}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(location)}`;
  }

  // ICS File Generator helper
  function downloadIcsFile(title, description, location, startDate, endDate, filename) {
    const formatDate = (d) => d.toISOString().replace(/-|:|\.\d+/g, '');
    const icsData = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Tintu and Edison Wedding//EN',
      'BEGIN:VEVENT',
      `SUMMARY:${title}`,
      `DESCRIPTION:${description}`,
      `LOCATION:${location}`,
      `DTSTART:${formatDate(startDate)}`,
      `DTEND:${formatDate(endDate)}`,
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  if (googleCalWeddingBtn) {
    googleCalWeddingBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const url = makeGoogleCalUrl(
        "Holy Matrimony of Tintu Simon & Edison",
        "Sacred Nuptial Mass and Wedding Celebration at St. Anthony's Forane Church, Valiyathura.",
        "St. Anthony's Forane Church, Valiyathura, Thiruvananthapuram, Kerala 695008",
        "20260930T060000Z", // 1 Oct 2026 11:30 AM IST = 06:00 UTC
        "20260930T103000Z"
      );
      window.open(url, '_blank');
    });
  }

  if (googleCalEngBtn) {
    googleCalEngBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const url = makeGoogleCalUrl(
        "Engagement Ceremony of Tintu Simon & Edison Benjamine",
        "Sacred Ring Exchange and Celebration at St. Antony's Roman Catholic Church.",
        "St. Antony's Roman Catholic Church",
        "20260927T060000Z",
        "20260927T093000Z"
      );
      window.open(url, '_blank');
    });
  }

  if (icsWeddingBtn) {
    icsWeddingBtn.addEventListener('click', (e) => {
      e.preventDefault();
      downloadIcsFile(
        "Holy Matrimony of Tintu Simon & Edison Benjamine",
        "Sacred Nuptial Mass & Wedding Reception",
        "St. Antony's Forane Church, Valiyathura, Thiruvananthapuram, Kerala 695008",
        new Date("2026-10-01T11:30:00+05:30"),
        new Date("2026-10-01T15:30:00+05:30"),
        "Tintu-Edison-Holy-Matrimony.ics"
      );
    });
  }

  if (icsEngBtn) {
    icsEngBtn.addEventListener('click', (e) => {
      e.preventDefault();
      downloadIcsFile(
        "Engagement Ceremony of Tintu Simon & Edison Benjamine",
        "Sacred Ring Exchange Ceremony & Celebration",
        "St. Antony's Roman Catholic Church",
        new Date("2026-09-27T11:30:00+05:30"),
        new Date("2026-09-27T14:30:00+05:30"),
        "Tintu-Edison-Engagement.ics"
      );
    });
  }

  if (waShareBtn) {
    waShareBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const shareText = `✨ *Wedding Invitation* ✨\n\n*Tintu Simon & Edison Benjamine*\n\nBy the Grace of God, we joyfully invite you to celebrate our Holy Matrimony.\n\n💍 *Engagement:* 27 September 2026, 11:30 AM IST\n📍 *Engagement Venue:* St. Antony's Roman Catholic Church (https://maps.app.goo.gl/Dmm1nQgtYtWcAZCRA)\n\n⛪ *Holy Matrimony:* 1 October 2026, 11:30 AM IST\n📍 *Wedding Venue:* St. Antony's Forane Church, Valiyathura, Thiruvananthapuram\n\nView our official wedding invitation here:\n${window.location.href}`;
      window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`, '_blank');
    });
  }
}

/* --------------------------------------------------------------------------
   Scroll-Triggered Reveal Animations
   -------------------------------------------------------------------------- */
function setupScrollReveal() {
  const revealElements = document.querySelectorAll('[data-reveal]');

  if (!('IntersectionObserver' in window)) {
    revealElements.forEach(el => el.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

/* --------------------------------------------------------------------------
   Audio Player Floating Widget
   -------------------------------------------------------------------------- */
function setupAudioWidget() {
  const toggleBtn = document.getElementById('music-toggle-btn');
  const chimeBtn = document.getElementById('church-bell-btn');

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      WeddingAudioPlayer.toggle();
    });
  }

  if (chimeBtn) {
    chimeBtn.addEventListener('click', () => {
      WeddingAudioPlayer.playChime();
      WishesManager.triggerConfetti();
    });
  }
}
