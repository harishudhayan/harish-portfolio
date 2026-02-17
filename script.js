// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    body.classList.toggle('dark-mode');

    // Update CSS variables based on theme
    if (body.classList.contains('light-mode')) {
        document.documentElement.style.setProperty('--bg', 'var(--light-bg)');
        document.documentElement.style.setProperty('--surface', 'var(--light-surface)');
        document.documentElement.style.setProperty('--card', 'var(--light-card)');
        document.documentElement.style.setProperty('--accent', 'var(--light-accent)');
        document.documentElement.style.setProperty('--primary', 'var(--light-primary)');
        document.documentElement.style.setProperty('--secondary', 'var(--light-secondary)');
        document.documentElement.style.setProperty('--text', 'var(--light-text)');
        document.documentElement.style.setProperty('--subtext', 'var(--light-subtext)');
        document.documentElement.style.setProperty('--gradient', 'var(--light-gradient)');
        document.documentElement.style.setProperty('--glow', 'var(--light-glow)');
    } else {
        document.documentElement.style.setProperty('--bg', 'var(--dark-bg)');
        document.documentElement.style.setProperty('--surface', 'var(--dark-surface)');
        document.documentElement.style.setProperty('--card', 'var(--dark-card)');
        document.documentElement.style.setProperty('--accent', 'var(--dark-accent)');
        document.documentElement.style.setProperty('--primary', 'var(--dark-primary)');
        document.documentElement.style.setProperty('--secondary', 'var(--dark-secondary)');
        document.documentElement.style.setProperty('--text', 'var(--dark-text)');
        document.documentElement.style.setProperty('--subtext', 'var(--dark-subtext)');
        document.documentElement.style.setProperty('--gradient', 'var(--dark-gradient)');
        document.documentElement.style.setProperty('--glow', 'var(--dark-glow)');
    }

    // Save preference
    localStorage.setItem('theme', body.classList.contains('light-mode') ? 'light' : 'dark');
});

// Load saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    body.classList.add('light-mode');
    body.classList.remove('dark-mode');
    document.documentElement.style.setProperty('--bg', 'var(--light-bg)');
    document.documentElement.style.setProperty('--surface', 'var(--light-surface)');
    document.documentElement.style.setProperty('--card', 'var(--light-card)');
    document.documentElement.style.setProperty('--accent', 'var(--light-accent)');
    document.documentElement.style.setProperty('--primary', 'var(--light-primary)');
    document.documentElement.style.setProperty('--secondary', 'var(--light-secondary)');
    document.documentElement.style.setProperty('--text', 'var(--light-text)');
    document.documentElement.style.setProperty('--subtext', 'var(--light-subtext)');
    document.documentElement.style.setProperty('--gradient', 'var(--light-gradient)');
    document.documentElement.style.setProperty('--glow', 'var(--light-glow)');
}

// Typing Effect
const typingText = document.getElementById('typingText');
const roles = [
    "Full Stack Developer",
    "AI/ML Enthusiast",
    "UI/UX Designer",
    "Problem Solver",
    "Tech Innovator"
];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeWriter() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
        typingText.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        setTimeout(typeWriter, 2000);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeWriter, 500);
    } else {
        setTimeout(typeWriter, isDeleting ? 50 : 100);
    }
}
// Start typing effect
setTimeout(typeWriter, 1000);

// Scroll Animation (Fade-in)
const fadeElements = document.querySelectorAll('.fade-in');

const checkScroll = () => {
    fadeElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (elementTop < windowHeight - 100) {
            element.classList.add('visible');
        }
    });
};

window.addEventListener('scroll', checkScroll);
window.addEventListener('load', checkScroll);

// Navigation Dots
const navDots = document.querySelectorAll('.nav-dot');
const sections = ['home', 'about', 'skills', 'projects', 'timeline', 'contact'];

function updateActiveNav() {
    const scrollPosition = window.scrollY + 100;

    sections.forEach((sectionId, index) => {
        const section = document.getElementById(sectionId);
        if (section.offsetTop <= scrollPosition &&
            section.offsetTop + section.offsetHeight > scrollPosition) {
            navDots.forEach(dot => dot.classList.remove('active'));
            navDots[index].classList.add('active');
        }
    });
}

window.scrollToSection = function(sectionId) {
    const section = document.getElementById(sectionId);
    window.scrollTo({
        top: section.offsetTop,
        behavior: 'smooth'
    });
};

window.addEventListener('scroll', updateActiveNav);

// Particle System
const particlesContainer = document.getElementById('particles');

function createParticle() {
    const particle = document.createElement('div');
    particle.style.position = 'absolute';
    particle.style.width = Math.random() * 4 + 1 + 'px';
    particle.style.height = particle.style.width;
    particle.style.background = `hsl(${Math.random() * 60 + 200}, 100%, 70%)`;
    particle.style.borderRadius = '50%';
    particle.style.left = Math.random() * 100 + 'vw';
    particle.style.top = '-10px';
    particle.style.opacity = Math.random() * 0.5 + 0.3;
    particle.style.zIndex = '-1';

    particlesContainer.appendChild(particle);

    const animation = particle.animate([
        { transform: 'translateY(0) rotate(0deg)', opacity: particle.style.opacity },
        { transform: `translateY(${window.innerHeight + 100}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
    ], {
        duration: Math.random() * 4000 + 2000,
        easing: 'cubic-bezier(0, 0.8, 1, 0.2)'
    });

    animation.onfinish = () => {
        particle.remove();
    };
}
// Create particles at intervals
setInterval(createParticle, 200);
for (let i = 0; i < 30; i++) {
    setTimeout(createParticle, i * 100);
}

// Form Submission
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();

    // Simple validation
    let isValid = true;
    e.target.querySelectorAll('input, textarea').forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = 'var(--secondary)';
        } else {
            input.style.borderColor = '';
        }
    });

    if (isValid) {
        alert('Thank you for your message! I will get back to you soon.');
        e.target.reset();

        // Success animation
        const submitBtn = e.target.querySelector('button[type="submit"]');
        submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
        submitBtn.style.background = 'var(--accent)';

        setTimeout(() => {
            submitBtn.innerHTML = 'Send Message';
            submitBtn.style.background = '';
        }, 3000);
    } else {
        alert('Please fill in all required fields.');
    }
});

// Image error handling
const profileImage = document.querySelector('.photo-placeholder img');
if (profileImage) {
    profileImage.onerror = function() {
        // If image fails to load, show fallback content
        const placeholder = document.querySelector('.photo-placeholder');
        placeholder.innerHTML = `
            <i class="fas fa-user-circle"></i>
            <p>Harish Udhayan</p>
            <p style="font-size: 0.9rem; margin-top: 10px;">Full Stack Developer</p>
        `;
    };
}

// Mouse Move Parallax Effect
document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;

    const floatingElements = document.querySelectorAll('.floating-element');
    floatingElements.forEach((element, index) => {
        const speed = 0.1 + (index * 0.05);
        const x = (mouseX * 100 - 50) * speed;
        const y = (mouseY * 100 - 50) * speed;
        element.style.transform = `translate(${x}px, ${y}px)`;
    });

    // Photo frame tilt effect
    const photoFrame = document.querySelector('.photo-frame');
    if (photoFrame) {
        const tiltX = (mouseY - 0.5) * 10;
        const tiltY = (mouseX - 0.5) * -10;
        photoFrame.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    }
});

// Sparkle effect on skill tags
document.querySelectorAll('.skill-tag').forEach(tag => {
    tag.addEventListener('mouseenter', function() {
        this.classList.add('sparkle');
    });
    tag.addEventListener('mouseleave', function() {
        this.classList.remove('sparkle');
    });
});

// Initialize
checkScroll();
updateActiveNav();

// Vercel deployment check (optional)
console.log('Portfolio loaded successfully');