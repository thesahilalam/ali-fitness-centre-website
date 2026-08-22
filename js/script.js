/**
 * Ali fitness centre - Client Demo Interactive Script
 * Features:
 * 1. Real-Time IST Gym Operating Status Indicator
 * 2. Mobile Navigation Drawer & Accessibility
 * 3. Interactive Gallery Lightbox
 * 4. 1-Click Copy Gym Address to Clipboard with Toast
 * 5. Accessible FAQ Accordion
 * 6. Interactive Live Theme Switcher
 * 7. Scroll-to-Top Button
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeSwitcher();
  initLiveStatusIndicator();
  initMobileNav();
  initGalleryLightbox();
  initCopyAddress();
  initFaqAccordion();
  initScrollToTop();
});

/* ==========================================================================
   1. Real-Time IST Gym Operating Status Indicator
   ========================================================================== */
function initLiveStatusIndicator() {
  const statusBadge = document.getElementById('liveGymStatus');
  const pulseDot = document.getElementById('livePulseDot');
  const morningCard = document.getElementById('morningSlotCard');
  const eveningCard = document.getElementById('eveningSlotCard');

  if (!statusBadge || !pulseDot) return;

  function updateStatus() {
    // Compute current Indian Standard Time (IST: UTC + 5 hours 30 minutes)
    const now = new Date();
    const utcTime = now.getTime() + (now.getTimezoneOffset() * 60000);
    const istOffset = 5.5 * 3600000;
    const istDate = new Date(utcTime + istOffset);

    const day = istDate.getDay(); // 0 = Sunday, 1 = Mon, ..., 6 = Sat
    const hours = istDate.getHours();
    const minutes = istDate.getMinutes();
    const currentMinutes = hours * 60 + minutes;

    // Operating slots in minutes from midnight
    const morningStart = 6 * 60;        // 06:00 AM (360)
    const morningEnd = 12 * 60;         // 12:00 PM (720)
    const eveningStart = 17 * 60;       // 05:00 PM (1020)
    const eveningEnd = 22 * 60 + 30;    // 10:30 PM (1350)

    // Reset indicator classes
    statusBadge.className = 'status-live-indicator';
    pulseDot.className = 'badge-pulse-dot';
    if (morningCard) morningCard.classList.remove('is-highlighted');
    if (eveningCard) eveningCard.classList.remove('is-highlighted');

    if (day === 0) {
      // Sunday
      statusBadge.classList.add('is-break');
      pulseDot.classList.add('is-break');
      statusBadge.innerHTML = `<span class="badge-pulse-dot is-break"></span> Sunday • Confirm via WhatsApp`;
    } else {
      // Monday - Saturday
      if (currentMinutes >= morningStart && currentMinutes < morningEnd) {
        // Active Morning Session
        statusBadge.classList.add('is-open');
        pulseDot.classList.add('is-open');
        statusBadge.innerHTML = `<span class="badge-pulse-dot is-open"></span> Open Now • Morning Session (until 12 PM)`;
        if (morningCard) morningCard.classList.add('is-highlighted');
      } else if (currentMinutes >= morningEnd && currentMinutes < eveningStart) {
        // Afternoon Break
        statusBadge.classList.add('is-break');
        pulseDot.classList.add('is-break');
        statusBadge.innerHTML = `<span class="badge-pulse-dot is-break"></span> Afternoon Break • Opens at 5:00 PM`;
      } else if (currentMinutes >= eveningStart && currentMinutes < eveningEnd) {
        // Active Evening Session
        statusBadge.classList.add('is-open');
        pulseDot.classList.add('is-open');
        statusBadge.innerHTML = `<span class="badge-pulse-dot is-open"></span> Open Now • Evening Session (until 10:30 PM)`;
        if (eveningCard) eveningCard.classList.add('is-highlighted');
      } else {
        // Night Closed
        statusBadge.classList.add('is-closed');
        pulseDot.classList.add('is-closed');
        statusBadge.innerHTML = `<span class="badge-pulse-dot is-closed"></span> Closed Now • Opens 6:00 AM`;
      }
    }
  }

  updateStatus();
  // Refresh status every 60 seconds
  setInterval(updateStatus, 60000);
}

/* ==========================================================================
   2. Mobile Navigation Drawer
   ========================================================================== */
function initMobileNav() {
  const toggleBtn = document.getElementById('mobileNavToggle');
  const drawer = document.getElementById('mobileDrawer');
  const navLinks = document.querySelectorAll('.mobile-nav-link, .mobile-drawer-footer a');

  if (!toggleBtn || !drawer) return;

  function toggleMenu(open) {
    const shouldOpen = open !== undefined ? open : !drawer.classList.contains('is-active');
    toggleBtn.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
    drawer.classList.toggle('is-active', shouldOpen);
    document.body.style.overflow = shouldOpen ? 'hidden' : '';
  }

  toggleBtn.addEventListener('click', () => toggleMenu());

  // Close when clicking any nav link
  navLinks.forEach(link => {
    link.addEventListener('click', () => toggleMenu(false));
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-active')) {
      toggleMenu(false);
    }
  });
}

/* ==========================================================================
   3. Interactive Gallery Lightbox
   ========================================================================== */
function initGalleryLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('galleryLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const closeBtn = document.getElementById('lightboxCloseBtn');

  if (!lightbox || !lightboxImg || galleryItems.length === 0) return;

  function openLightbox(item) {
    const img = item.querySelector('.gallery-img');
    const caption = item.querySelector('.gallery-caption');
    
    if (img) {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt || 'Gym Gallery Image';
      lightboxCaption.textContent = caption ? caption.textContent : '';
      lightbox.classList.add('is-active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeLightbox() {
    lightbox.classList.remove('is-active');
    document.body.style.overflow = '';
  }

  galleryItems.forEach(item => {
    item.addEventListener('click', () => openLightbox(item));
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(item);
      }
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('is-active')) {
      closeLightbox();
    }
  });
}

/* ==========================================================================
   4. One-Click Copy Address to Clipboard
   ========================================================================== */
function initCopyAddress() {
  const copyBtn = document.getElementById('copyAddressBtn');
  const toast = document.getElementById('copyToast');

  if (!copyBtn || !toast) return;

  const addressText = "H-569/A, Shamsul Rd, Jaitpur Extension Part II, Khadda Colony, Jaitpur, Delhi, 110044";

  copyBtn.addEventListener('click', async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(addressText);
      } else {
        // Fallback for non-https / older browsers
        const tempInput = document.createElement('textarea');
        tempInput.value = addressText;
        tempInput.style.position = 'fixed';
        tempInput.style.opacity = '0';
        document.body.appendChild(tempInput);
        tempInput.focus();
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }

      // Show Toast Notification
      toast.classList.add('is-visible');
      setTimeout(() => {
        toast.classList.remove('is-visible');
      }, 2500);
    } catch (err) {
      console.warn('Failed to copy address:', err);
    }
  });
}

/* ==========================================================================
   5. Accessible FAQ Accordion
   ========================================================================== */
function initFaqAccordion() {
  const faqButtons = document.querySelectorAll('.faq-question-btn');

  faqButtons.forEach(button => {
    button.addEventListener('click', () => {
      const isExpanded = button.getAttribute('aria-expanded') === 'true';
      const parentItem = button.closest('.faq-item');

      // Close all items
      faqButtons.forEach(btn => {
        btn.setAttribute('aria-expanded', 'false');
        const item = btn.closest('.faq-item');
        if (item) item.classList.remove('is-open');
      });

      // Toggle current item
      if (!isExpanded && parentItem) {
        button.setAttribute('aria-expanded', 'true');
        parentItem.classList.add('is-open');
      }
    });
  });
}

/* ==========================================================================
   6. Theme — Emerald Green (Locked Permanently)
   Theme is set via data-theme="emerald" on <html> element.
   No runtime switching needed.
   ========================================================================== */
function initThemeSwitcher() {
  // Theme locked to Emerald Green via HTML attribute.
  // Clear any previous localStorage preference to avoid conflicts.
  localStorage.removeItem('ali_fitness_theme');
}

/* ==========================================================================
   7. Scroll to Top Button
   ========================================================================== */
function initScrollToTop() {
  const btn = document.getElementById('scrollTopBtn');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('is-visible');
    } else {
      btn.classList.remove('is-visible');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
