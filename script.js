/* ===================================================== */
/* SMOOTH SCROLLING FOR INTERNAL LINKS */
/* ===================================================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');

        if (targetId.length > 1) {
            e.preventDefault();
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});


/* ===================================================== */
/* STICKY HEADER SHRINK EFFECT */
/* ===================================================== */
const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
        header.classList.add('header-shrink');
    } else {
        header.classList.remove('header-shrink');
    }
});


/* ===================================================== */
/* ACTIVE NAVIGATION HIGHLIGHTING */
/* ===================================================== */
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.main-nav a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});


/* ===================================================== */
/* SCROLL REVEAL ANIMATIONS */
/* ===================================================== */
const revealElements = document.querySelectorAll('.section, .service-card, .approach-grid div');

const observerOptions = {
    threshold: 0.1
};

const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

revealElements.forEach(el => {
    el.classList.add('hidden'); // initially hidden
    revealOnScroll.observe(el);
});


/* ===================================================== */
/* CONTACT FORM HANDLING */
/* ===================================================== */
const form = document.getElementById('contact-form');

if (form) {
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !message) {
            showMessage("Please complete all required fields.", false);
            return;
        }

        if (!validateEmail(email)) {
            showMessage("Please enter a valid email address.", false);
            return;
        }

        // Simulated submission
        showMessage("Thank you. Your inquiry has been received.", true);
        form.reset();
    });
}


/* ===================================================== */
/* EMAIL VALIDATION FUNCTION */
/* ===================================================== */
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}


/* ===================================================== */
/* MESSAGE DISPLAY FUNCTION */
/* ===================================================== */
function showMessage(message, isSuccess) {
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }

    const messageDiv = document.createElement('div');
    messageDiv.classList.add('form-message');
    messageDiv.textContent = message;

    if (isSuccess) {
        messageDiv.style.color = "#065f46";
        messageDiv.style.backgroundColor = "#d1fae5";
        messageDiv.style.border = "1px solid #10b981";
    } else {
        messageDiv.style.color = "#7f1d1d";
        messageDiv.style.backgroundColor = "#fee2e2";
        messageDiv.style.border = "1px solid #ef4444";
    }

    messageDiv.style.padding = "10px";
    messageDiv.style.marginBottom = "15px";
    messageDiv.style.borderRadius = "4px";
    messageDiv.style.fontSize = "0.95rem";

    form.prepend(messageDiv);
}
