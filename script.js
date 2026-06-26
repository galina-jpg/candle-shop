document.querySelector('.contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const btn = this.querySelector('button');
  btn.textContent = 'Отправлено ✓';
  btn.style.background = '#4a7a4a';
  setTimeout(() => {
    btn.textContent = 'Отправить';
    btn.style.background = '';
    this.reset();
  }, 3000);
});

document.querySelectorAll('nav a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});
