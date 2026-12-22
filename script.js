// Contact form (EmailJS)
const contactForm = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');
const buttonContent = submitBtn.innerHTML; // keeps the icon

contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    emailjs.sendForm('service_wak5za1', 'template_une9arg', this)
        .then(() => {
            alert('Message sent successfully!');
            contactForm.reset();
        })
        .catch((error) => {
            console.error('EmailJS Error:', error);
            alert('Failed to send message. Please try again.');
        })
        .finally(() => {
            submitBtn.innerHTML = buttonContent;
            submitBtn.disabled = false;
        });
});

// Mobile menu toggle
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Highlight the active navigation link
function setActiveLink(id) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === id);
    });
}

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (target) {
            window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
            mobileMenu.classList.add('hidden');
            setActiveLink(targetId);
        }
    });
});

// Active link and back-to-top button on scroll
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
    const position = window.scrollY;

    document.querySelectorAll('section').forEach(section => {
        const top = section.offsetTop - 100;
        if (position >= top && position < top + section.offsetHeight) {
            setActiveLink('#' + section.id);
        }
    });

    backToTop.classList.toggle('hidden', position <= 300);
});

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Animate skill bars once
function animateSkillBars() {
    const skills = document.getElementById('skills');
    if (window.scrollY <= skills.offsetTop - window.innerHeight + 200) return;

    document.querySelectorAll('.skill-progress').forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => { bar.style.width = width; }, 100);
    });
    window.removeEventListener('scroll', animateSkillBars);
}

window.addEventListener('scroll', animateSkillBars);
