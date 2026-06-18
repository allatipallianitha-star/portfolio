// Mobile nav toggle
function toggleMenu() {
  const navLinks = document.querySelector('.nav-links');
  navLinks.classList.toggle('open');
}

// Close mobile nav when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('.nav-links').classList.remove('open');
  });
});

// Contact form handler
function handleSubmit(event) {
  event.preventDefault();
  const successMsg = document.getElementById('form-success');
  successMsg.textContent = 'Thanks for reaching out! I\'ll get back to you soon.';
  event.target.reset();
  setTimeout(() => { successMsg.textContent = ''; }, 5000);
}

// Animate skill bars on scroll into view
const skillBars = document.querySelectorAll('.skill-progress');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar = entry.target;
      const targetWidth = bar.style.width;
      bar.style.width = '0%';
      requestAnimationFrame(() => {
        bar.style.transition = 'width 1s ease';
        bar.style.width = targetWidth;
      });
      observer.unobserve(bar);
    }
  });
}, { threshold: 0.3 });

skillBars.forEach(bar => observer.observe(bar));

// Highlight active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === '#' + current) {
      link.style.color = '#fffffe';
    }
  });
});
