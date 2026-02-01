// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.querySelector('.theme-icon');
const body = document.body;

// Check for saved theme preference or default to dark
const currentTheme = localStorage.getItem('theme') || 'dark';
if (currentTheme === 'light') {
  body.classList.add('light-mode');
  if (themeIcon) themeIcon.textContent = '☀️';
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    
    if (body.classList.contains('light-mode')) {
      if (themeIcon) themeIcon.textContent = '☀️';
      localStorage.setItem('theme', 'light');
    } else {
      if (themeIcon) themeIcon.textContent = '🌙';
      localStorage.setItem('theme', 'dark');
    }
  });
}

// Auto-sliding testimonials
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');

function showTestimonial(index) {
  testimonials.forEach(card => card.classList.remove('active'));
  dots.forEach(dot => dot.classList.remove('active'));
  
  if (testimonials[index]) {
    testimonials[index].classList.add('active');
    dots[index].classList.add('active');
  }
}

function nextTestimonial() {
  currentTestimonial = (currentTestimonial + 1) % testimonials.length;
  showTestimonial(currentTestimonial);
}

function currentSlide(index) {
  currentTestimonial = index;
  showTestimonial(currentTestimonial);
}

setInterval(nextTestimonial, 5000);
showTestimonial(0);