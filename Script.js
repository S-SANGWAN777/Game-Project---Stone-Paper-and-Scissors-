// Dom Element Declarations
const ctaButton = document.getElementById('cta-button');
const welcomeHeading = document.getElementById('welcome-heading');
const themeToggle = document.getElementById('theme-toggle');

// Event Handling for Hero Section Magic Button
ctaButton.addEventListener('click', () => {
    welcomeHeading.textContent = "You triggered the Javascript code!";
    welcomeHeading.style.color = "#28a745";
    ctaButton.textContent = "Success!";
    ctaButton.style.backgroundColor = "#28a745";
});

// Event Handling for Theme Switcher (Dark/Light Mode toggling)
themeToggle.addEventListener('click', () => {
    const currentTheme = document.body.getAttribute('data-theme');
    
    if (currentTheme === 'dark') {
        document.body.removeAttribute('data-theme');
    } else {
        document.body.setAttribute('data-theme', 'dark');
    }
});
