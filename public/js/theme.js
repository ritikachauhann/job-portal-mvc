// Theme Toggle for all pages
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