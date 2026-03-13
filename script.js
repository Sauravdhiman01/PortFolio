// ===============================
// NAVBAR HAMBURGER TOGGLE
// ===============================
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close menu when link clicked (mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// ===============================
// SKILL BARS ANIMATION ON SCROLL
// ===============================
const skillProgress = document.querySelectorAll('.skill-progress');

const animateSkills = () => {
    const triggerBottom = window.innerHeight * 0.8;

    skillProgress.forEach(bar => {
        const barTop = bar.getBoundingClientRect().top;
        const skillValue = bar.dataset.progress;

        if (barTop < triggerBottom) {
            bar.style.width = skillValue;
        }
    });
};

window.addEventListener('scroll', animateSkills);
window.addEventListener('load', animateSkills); // also run on page load

// ===============================
// OVERLAY "MORE SKILLS" POPUP
// ===============================
const overlay = document.querySelector('.overlay');
const openBtn = document.querySelector('.btn-outline');
const closeBtn = document.querySelector('.close-overlay');

openBtn.addEventListener('click', () => {
    overlay.style.display = 'flex';
});

closeBtn.addEventListener('click', () => {
    overlay.style.display = 'none';
});

// Close overlay when clicking outside content
overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.style.display = 'none';
});

// ===============================
// SMOOTH SCROLL FOR NAV LINKS
// ===============================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));
        if(target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===============================
// HIGHLIGHT ACTIVE NAV LINK ON SCROLL
// ===============================
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links li a');

const highlightNav = () => {
    let scrollPos = window.scrollY + 200;

    sections.forEach(section => {
        if(scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
            navItems.forEach(link => {
                link.classList.remove('active');
                if(link.getAttribute('href') === `#${section.id}`){
                    link.classList.add('active');
                }
            });
        }
    });
};

window.addEventListener('scroll', highlightNav);
window.addEventListener('load', highlightNav);