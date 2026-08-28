# 💍 Tintu Simon & Edison — Royal Christian Wedding Invitation

An ultra-premium, luxury wedding invitation website crafted for the sacred Kerala Christian wedding of **Tintu Simon** & **Edison**.

---

## ✨ Features & Highlights

1. **Royal Wax Seal & Opening Experience**:
   - 3D royal envelope with gold wax seal monogram `T & E` and Christian cross emblem.
   - Interactive seal breaking animation with sound chime transitioning into the wedding portal.
2. **Bilingual Support (English ⇄ Malayalam)**:
   - One-click instant language toggle between English and Malayalam (മലയാളം) covering all content, dates, and scriptures without page reload.
3. **Dual Luxury Countdown Timers**:
   - **Engagement Ceremony**: 27 September 2026 at 11:30 AM IST
   - **Holy Matrimony**: 1 October 2026 at 11:30 AM IST
   - Live Days, Hours, Minutes, and Seconds with celebratory milestone banners.
4. **Cathedral Bible Verse Section**:
   - 1 Corinthians 13:4-5, Ecclesiastes 4:12, and Colossians 3:14 in stained glass cathedral arch framing.
5. **Magazine-Style Couple Story & Timeline**:
   - Chapter-by-chapter romantic storytelling with photography frames.
6. **Events Schedule & Calendar Sync**:
   - One-tap "Add to Google Calendar" and Apple iCal (.ics) downloadable invites.
7. **Interactive Venue Guide**:
   - St. Anthony's Forane Church, Valiyathura location with embedded Google Maps, direct Apple/Google Maps links, and airport/station distance markers.
8. **Curated Masonry Photo Gallery**:
   - Categorized lightbox viewer with smooth zoom and keyboard navigation.
9. **Smart RSVP & Digital Wedding Pass**:
   - Form validation, persistent `localStorage` database, and instant **Digital Wedding Pass** with QR badge that guests can screenshot or print.
   - Ready-to-connect Google Sheets webhook integration (`google-sheets-script.js`).
10. **Live Guest Wishes & Blessings Wall**:
    - Live guestbook with golden confetti animation, emoji reactions (💖, 🕊️, 🙏, 💐), and persistent storage.
11. **Ambient Background Music Player**:
    - Procedural sacred acoustic piano/violin wedding hymn using Web Audio API + HTML5 audio support, sound visualizer, and church bell chime button.
12. **Family Contacts Concierge**:
    - Direct Call and WhatsApp buttons for Bride & Groom family coordinators.

---

## 🚀 Quick Start & Local Preview

To view the website locally, you can serve it with any lightweight HTTP server or open `index.html` directly in your browser.

```bash
# Using Python
python -m http.server 8080

# Or using Node.js / npx
npx serve .
```

Then navigate to `http://localhost:8080`.

---

## 🎨 Customizing Photos & Audio

- **Couple & Gallery Photos**: Replace the images in `assets/images/` with your actual wedding photography:
  - `hero-couple.jpg`: Main hero portrait
  - `engagement.jpg`: Engagement photoshoot
  - `church-sanctuary.jpg`: Church altar / sanctuary photo
  - `wedding-rings.jpg`: Rings and Bible shot
  - `prewedding.jpg`: Pre-wedding shoot
  - `bride.jpg`: Bride portrait
- **Background Music**: You can replace or supplement the audio with your custom MP3 in `assets/audio/` and update `js/audio-player.js`.

---

## 📊 Google Sheets RSVP Automation

To sync all incoming RSVPs in real time to your Google Sheets:
1. Open [Google Sheets](https://sheets.new) and name it "RSVP Responses".
2. Add column headers in Row 1: `Pass ID`, `Guest Name`, `Phone`, `Ceremony`, `Guests`, `Diet`, `Message`, `Timestamp`.
3. Go to **Extensions > Apps Script**, paste the contents of `google-sheets-script.js`, and click **Deploy > New Deployment**.
4. Set access to **Anyone** and copy the Web App URL.
5. In `index.html`, add `<script>window.GOOGLE_SHEETS_WEBHOOK_URL = "YOUR_URL_HERE";</script>`.

---

## 🌐 Deploy to Vercel or Netlify

- **Vercel**: Import the repository or run `vercel` via CLI (pre-configured with `vercel.json`).
- **Netlify**: Drag & drop the project folder or link Git repository (pre-configured with `netlify.toml`).

---

© 2026 Tintu Simon & Edison Wedding.
