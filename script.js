// ============================================
// SCROLL REVEAL
// ============================================
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach((el) => revealObserver.observe(el));

// ============================================
// PDF MODAL
// ============================================
const modal = document.getElementById('pdfModal');
const modalFrame = document.getElementById('pdfModalFrame');
const modalTitle = document.getElementById('pdfModalTitle');

function openPdfModal(pdfPath, title) {
  modalFrame.src = pdfPath;
  modalTitle.textContent = title || 'Documento';
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closePdfModal() {
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  modalFrame.src = '';
  document.body.style.overflow = '';
}

document.querySelectorAll('[data-pdf]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const pdfPath = btn.getAttribute('data-pdf');
    const title = btn.getAttribute('data-title');
    openPdfModal(pdfPath, title);
  });
});

document.querySelectorAll('[data-close]').forEach((el) => {
  el.addEventListener('click', closePdfModal);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('is-open')) {
    closePdfModal();
  }
});

// ============================================
// NAV — subtle border on scroll
// ============================================
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    nav.style.borderBottomColor = 'rgba(0,0,0,0.08)';
  } else {
    nav.style.borderBottomColor = 'transparent';
  }
}, { passive: true });
