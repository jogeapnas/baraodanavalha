AOS.init({ duration: 1000, once: true });

const toggleBtn = document.getElementById('dark-mode-toggle');
const body = document.body;
const icon = document.getElementById('theme-icon');

toggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    const isDark = body.classList.contains('dark-mode');
    icon.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
    icon.textContent = '☀️';
}