// Interactive project category filter
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('#projects-grid .project-card');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;

    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    projectCards.forEach((card) => {
      const categories = (card.dataset.category || '').split(' ');
      const match = filter === 'all' || categories.includes(filter);
      card.style.display = match ? 'flex' : 'none';
    });
  });
});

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
