// Interactive project category filter + View More toggle
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = Array.from(document.querySelectorAll('#projects-grid .project-card'));
const toggleBtn = document.getElementById('projects-toggle-btn');

const INITIAL_VISIBLE = 3;
let activeFilter = 'all';
let showAll = false;

function renderProjects() {
  const matching = projectCards.filter((card) => {
    const categories = (card.dataset.category || '').split(' ');
    return activeFilter === 'all' || categories.includes(activeFilter);
  });

  projectCards.forEach((card) => {
    card.style.display = 'none';
  });

  const limit = showAll ? matching.length : INITIAL_VISIBLE;
  matching.slice(0, limit).forEach((card) => {
    card.style.display = 'flex';
  });

  if (toggleBtn) {
    if (matching.length <= INITIAL_VISIBLE) {
      toggleBtn.style.display = 'none';
    } else {
      toggleBtn.style.display = 'inline-flex';
      const remaining = matching.length - INITIAL_VISIBLE;
      toggleBtn.textContent = showAll ? 'Show Less ↑' : `View More (${remaining}) →`;
    }
  }
}

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    activeFilter = btn.dataset.filter;
    showAll = false;

    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects();
  });
});

if (toggleBtn) {
  toggleBtn.addEventListener('click', () => {
    showAll = !showAll;
    renderProjects();
  });
}

renderProjects();

// Terminal contact form feedback
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm && formStatus) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = contactForm.querySelector('#name')?.value.trim() || 'there';
    formStatus.textContent = `> Message queued for Revanth. Thanks, ${name}!`;
    contactForm.reset();
  });
}

// Certificate preview modal
const certCards = document.querySelectorAll('.cert-card[data-cert-src]');
const certBackdrop = document.getElementById('cert-modal-backdrop');
const certTitle = document.getElementById('cert-modal-title');
const certImg = document.getElementById('cert-modal-img');
const certFallback = document.getElementById('cert-modal-fallback');
const certCloseBtn = document.getElementById('cert-modal-close');
const certZoomBtn = document.getElementById('cert-zoom-btn');
const certDownloadBtn = document.getElementById('cert-download-btn');

function openCertModal(title, src) {
  if (!certBackdrop || !certImg || !certTitle) return;
  certTitle.textContent = title;
  certImg.classList.remove('zoomed');
  if (certZoomBtn) certZoomBtn.textContent = 'Zoom 1.35x';
  if (certFallback) certFallback.style.display = 'none';
  certImg.style.display = 'block';
  certImg.src = src;
  certImg.alt = `${title} certificate`;
  if (certDownloadBtn) {
    certDownloadBtn.href = src;
    certDownloadBtn.setAttribute('download', src.split('/').pop() || 'certificate.png');
  }
  certBackdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCertModal() {
  if (!certBackdrop) return;
  certBackdrop.classList.remove('open');
  document.body.style.overflow = '';
}

if (certImg && certFallback) {
  certImg.addEventListener('error', () => {
    certImg.style.display = 'none';
    certFallback.style.display = 'block';
  });
}

certCards.forEach((card) => {
  const trigger = () => openCertModal(card.dataset.certTitle, card.dataset.certSrc);
  card.addEventListener('click', trigger);
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      trigger();
    }
  });
});

if (certCloseBtn) {
  certCloseBtn.addEventListener('click', closeCertModal);
}

if (certBackdrop) {
  certBackdrop.addEventListener('click', (e) => {
    if (e.target === certBackdrop) {
      closeCertModal();
    }
  });
}

if (certZoomBtn && certImg) {
  certZoomBtn.addEventListener('click', () => {
    const zoomed = certImg.classList.toggle('zoomed');
    certZoomBtn.textContent = zoomed ? 'Reset Zoom' : 'Zoom 1.35x';
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && certBackdrop?.classList.contains('open')) {
    closeCertModal();
  }
});

// Tech Stack: expand/collapse, hover/focus description, viewport entrance
const stackCards = document.querySelectorAll('.stack-cat-card');

stackCards.forEach((card) => {
  const header = card.querySelector('.stack-cat-header');
  const toggle = card.querySelector('.stack-cat-toggle');
  const descBox = card.querySelector('.stack-desc-box');
  const defaultDesc = 'Hover or focus a technology to see its role.';

  if (header && toggle) {
    header.addEventListener('click', () => {
      const collapsed = card.classList.toggle('collapsed');
      header.setAttribute('aria-expanded', String(!collapsed));
      toggle.textContent = collapsed ? '+' : '−';
    });
  }

  card.querySelectorAll('.stack-item').forEach((item) => {
    const showDesc = () => {
      if (descBox) descBox.textContent = item.dataset.desc || defaultDesc;
    };
    const resetDesc = () => {
      if (descBox) descBox.textContent = defaultDesc;
    };
    item.addEventListener('mouseenter', showDesc);
    item.addEventListener('focus', showDesc);
    item.addEventListener('mouseleave', resetDesc);
    item.addEventListener('blur', resetDesc);
  });
});

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  stackCards.forEach((card) => observer.observe(card));
} else {
  stackCards.forEach((card) => card.classList.add('in-view'));
}
