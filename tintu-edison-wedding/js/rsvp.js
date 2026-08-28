/**
 * TINTU SIMON & EDISON LUXURY CHRISTIAN WEDDING
 * Interactive RSVP & Digital Wedding Pass Generator
 */

const RSVPManager = (function () {
  const STORAGE_KEY = 'tintu_edison_rsvps';

  function init() {
    const form = document.getElementById('wedding-rsvp-form');
    if (!form) return;

    form.addEventListener('submit', handleFormSubmit);

    // Pre-populate if already submitted
    const savedRSVP = localStorage.getItem('tintu_edison_my_rsvp');
    if (savedRSVP) {
      try {
        const data = JSON.parse(savedRSVP);
        renderDigitalPass(data);
      } catch (e) {
        console.error('Error parsing stored RSVP', e);
      }
    }
  }

  function handleFormSubmit(e) {
    e.preventDefault();

    const name = document.getElementById('rsvp-name').value.trim();
    const phone = document.getElementById('rsvp-phone').value.trim();
    const ceremony = document.querySelector('input[name="rsvp-ceremony"]:checked')?.value || 'both';
    const guests = document.getElementById('rsvp-guests').value || '1';
    const diet = document.getElementById('rsvp-diet').value || 'Non-Veg';
    const message = document.getElementById('rsvp-message').value.trim();

    if (!name || !phone) {
      alert('Please provide your name and mobile number.');
      return;
    }

    const rsvpRecord = {
      id: 'TE-' + Date.now().toString(36).toUpperCase(),
      name: name,
      phone: phone,
      ceremony: ceremony,
      guests: guests,
      diet: diet,
      message: message,
      submittedAt: new Date().toISOString()
    };

    // 1. Save to local storage
    const allRSVPs = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    allRSVPs.push(rsvpRecord);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(allRSVPs));
    localStorage.setItem('tintu_edison_my_rsvp', JSON.stringify(rsvpRecord));

    // 2. Google Sheets Webhook (if configured)
    if (window.GOOGLE_SHEETS_WEBHOOK_URL && window.GOOGLE_SHEETS_WEBHOOK_URL.startsWith('http')) {
      fetch(window.GOOGLE_SHEETS_WEBHOOK_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(rsvpRecord)
      }).catch(err => console.warn('Webhook sync error:', err));
    }

    // 3. Trigger celebratory confetti
    if (window.WishesManager && window.WishesManager.triggerConfetti) {
      window.WishesManager.triggerConfetti();
    }

    // 4. Also add message to guestbook if provided
    if (message && window.WishesManager && window.WishesManager.addWishDirectly) {
      window.WishesManager.addWishDirectly(name, message);
    }

    // 5. Render Digital Wedding Pass
    renderDigitalPass(rsvpRecord);

    // Scroll to pass
    const passCard = document.getElementById('digital-pass-card');
    if (passCard) {
      passCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  function renderDigitalPass(data) {
    const passCard = document.getElementById('digital-pass-card');
    const passGuest = document.getElementById('pass-guest-name');
    const passDetails = document.getElementById('pass-guest-details');
    const passQrContainer = document.getElementById('pass-qr-image');

    if (!passCard) return;

    if (passGuest) passGuest.innerText = data.name;

    const ceremonyLabels = {
      both: "Engagement & Holy Matrimony",
      wedding: "Holy Matrimony Only (1 Oct 2026)",
      engagement: "Engagement Ceremony Only (27 Sep 2026)",
      decline: "Wishing in Spirit"
    };

    const ceremonyText = ceremonyLabels[data.ceremony] || data.ceremony;

    if (passDetails) {
      passDetails.innerHTML = `
        <div style="font-size: 0.95rem; margin: 8px 0; color: #6B5E52;">
          <strong>Pass ID:</strong> ${data.id}<br>
          <strong>Ceremony:</strong> ${ceremonyText}<br>
          <strong>Guests Attending:</strong> ${data.guests} • <strong>Preference:</strong> ${data.diet}
        </div>
      `;
    }

    // Generate QR Code using QuickChart QR API
    if (passQrContainer) {
      const qrData = encodeURIComponent(`TINTU-EDISON-WEDDING-PASS | ${data.name} | PassID: ${data.id} | Guests: ${data.guests} | ${ceremonyText}`);
      passQrContainer.src = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${qrData}&color=2B231D&bgcolor=FAF7F2`;
    }

    passCard.classList.add('active');
  }

  // Export all RSVPs to CSV (Helper for wedding family coordinators)
  function exportRSVPsToCSV() {
    const allRSVPs = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (!allRSVPs.length) {
      alert('No RSVPs recorded yet.');
      return;
    }

    const headers = ['ID', 'Name', 'Phone', 'Ceremony', 'Guests', 'Diet', 'Message', 'SubmittedAt'];
    const rows = allRSVPs.map(r => [
      r.id,
      `"${(r.name || '').replace(/"/g, '""')}"`,
      `"${r.phone}"`,
      `"${r.ceremony}"`,
      r.guests,
      `"${r.diet}"`,
      `"${(r.message || '').replace(/"/g, '""')}"`,
      r.submittedAt
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `tintu-edison-wedding-rsvps-${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  return {
    init: init,
    exportCSV: exportRSVPsToCSV
  };
})();
