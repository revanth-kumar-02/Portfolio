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
