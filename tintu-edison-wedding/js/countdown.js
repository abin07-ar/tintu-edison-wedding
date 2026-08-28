/**
 * TINTU SIMON & EDISON LUXURY CHRISTIAN WEDDING
 * Dual Countdown Timer Engine
 */

const CountdownManager = (function () {
  // Event target dates in IST (UTC+5:30)
  const ENGAGEMENT_DATE = new Date("2026-09-27T11:30:00+05:30").getTime();
  const WEDDING_DATE = new Date("2026-10-01T11:30:00+05:30").getTime();

  let intervalId = null;

  function updateTimer(targetTime, prefix, bannerId, completeKey) {
    const now = new Date().getTime();
    const distance = targetTime - now;

    const daysEl = document.getElementById(`${prefix}-days`);
    const hoursEl = document.getElementById(`${prefix}-hours`);
    const minsEl = document.getElementById(`${prefix}-mins`);
    const secsEl = document.getElementById(`${prefix}-secs`);
    const unitsContainer = document.getElementById(`${prefix}-timer-units`);
    const bannerEl = document.getElementById(bannerId);

    if (distance < 0) {
      // Event has arrived or passed!
      if (unitsContainer) unitsContainer.style.display = "none";
      if (bannerEl) {
        bannerEl.style.display = "block";
        const currentLang = window.currentLanguage || 'en';
        if (translations[currentLang] && translations[currentLang][completeKey]) {
          bannerEl.innerText = translations[currentLang][completeKey];
        }
      }
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    if (daysEl) daysEl.innerText = String(days).padStart(2, "0");
    if (hoursEl) hoursEl.innerText = String(hours).padStart(2, "0");
    if (minsEl) minsEl.innerText = String(minutes).padStart(2, "0");
    if (secsEl) secsEl.innerText = String(seconds).padStart(2, "0");
  }

  function tick() {
    updateTimer(ENGAGEMENT_DATE, "eng", "eng-status-banner", "eng_complete_msg");
    updateTimer(WEDDING_DATE, "wed", "wed-status-banner", "wed_complete_msg");
  }

  function init() {
    tick();
    if (intervalId) clearInterval(intervalId);
    intervalId = setInterval(tick, 1000);
  }

  return {
    init: init,
    refresh: tick
  };
})();
