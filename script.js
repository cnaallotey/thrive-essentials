

const button = document.querySelector('.hero-cta');
const heading = document.getElementById('main-heading');

button.addEventListener('click', () => {
    heading.textContent = 'Welcome to Smart Money!';
    heading.style.color = "#2E8B57";
})
