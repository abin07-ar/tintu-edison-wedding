/**
 * TINTU SIMON & EDISON LUXURY CHRISTIAN WEDDING
 * Photo Gallery Filter & Fullscreen Lightbox
 */

const GalleryManager = (function () {
  let currentIndex = 0;
  let visibleItems = [];

  function init() {
    const filterBtns = document.querySelectorAll('.gallery-filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxImg = document.getElementById('lightbox-image');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close-btn');

    visibleItems = Array.from(galleryItems);

    // Filter clicks
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const category = btn.getAttribute('data-filter');

        galleryItems.forEach(item => {
          const itemCat = item.getAttribute('data-category');
          if (category === 'all' || itemCat === category) {
            item.style.display = 'block';
            item.style.animation = 'scaleIn 0.5s ease';
          } else {
            item.style.display = 'none';
          }
        });

        visibleItems = Array.from(galleryItems).filter(item => item.style.display !== 'none');
      });
    });

    // Item click -> Lightbox
    galleryItems.forEach((item, index) => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const caption = item.querySelector('.gallery-caption-title')?.innerText || '';
        if (img && lightboxImg && lightboxModal) {
          currentIndex = visibleItems.indexOf(item);
          lightboxImg.src = img.src;
          if (lightboxCaption) lightboxCaption.innerText = caption;
          lightboxModal.classList.add('open');
          document.body.style.overflow = 'hidden';
        }
      });
    });

    // Close lightbox
    if (lightboxClose && lightboxModal) {
      lightboxClose.addEventListener('click', closeLightbox);
      lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal) closeLightbox();
      });
    }

    // Keyboard support
    document.addEventListener('keydown', (e) => {
      if (!lightboxModal || !lightboxModal.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'ArrowLeft') showPrev();
    });
  }

  function showNext() {
    if (!visibleItems.length) return;
    currentIndex = (currentIndex + 1) % visibleItems.length;
    updateLightbox();
  }

  function showPrev() {
    if (!visibleItems.length) return;
    currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
    updateLightbox();
  }

  function updateLightbox() {
    const item = visibleItems[currentIndex];
    if (!item) return;
    const img = item.querySelector('img');
    const caption = item.querySelector('.gallery-caption-title')?.innerText || '';
    const lightboxImg = document.getElementById('lightbox-image');
    const lightboxCaption = document.getElementById('lightbox-caption');
    if (lightboxImg && img) lightboxImg.src = img.src;
    if (lightboxCaption) lightboxCaption.innerText = caption;
  }

  function closeLightbox() {
    const lightboxModal = document.getElementById('lightbox-modal');
    if (lightboxModal) {
      lightboxModal.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  return {
    init: init
  };
})();
