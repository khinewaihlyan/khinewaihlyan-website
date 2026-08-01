// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const backToTopButton = document.getElementById('backToTop');
const downloadCVButton = document.getElementById('downloadCV');

// Mobile Navigation Toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Back to top button functionality
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopButton.classList.add('show');
    } else {
        backToTopButton.classList.remove('show');
    }
});

backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Download CV functionality
downloadCVButton.addEventListener('click', () => {
    // Download the CV image
    const a = document.createElement('a');
    a.href = 'public/CV.png';
    a.download = 'Dr_Myat_Cho_Mon_Oo_CV.png';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    // Show download feedback
    const originalText = downloadCVButton.innerHTML;
    downloadCVButton.innerHTML = '<i class="fas fa-check"></i> Downloaded!';
    downloadCVButton.style.background = '#10b981';
    
    setTimeout(() => {
        downloadCVButton.innerHTML = originalText;
        downloadCVButton.style.background = '';
    }, 2000);
});

// Download CV functionality for profile section button
const downloadCVProfileButton = document.getElementById('downloadCVProfile');
downloadCVProfileButton.addEventListener('click', () => {
    // Download the CV image
    const a = document.createElement('a');
    a.href = 'public/CV.png';
    a.download = 'Dr_Myat_Cho_Mon_Oo_CV.png';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    // Show download feedback
    const originalText = downloadCVProfileButton.innerHTML;
    downloadCVProfileButton.innerHTML = '<i class="fas fa-check"></i> Downloaded!';
    downloadCVProfileButton.style.background = 'white';
    downloadCVProfileButton.style.color = '#14b8a6';
    
    setTimeout(() => {
        downloadCVProfileButton.innerHTML = originalText;
        downloadCVProfileButton.style.background = '';
        downloadCVProfileButton.style.color = '';
    }, 2000);
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Add animation styles and observe elements
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.timeline-item, .education-item, .skill-item, .language-item, .contact-card');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Add typing effect to hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect when page loads
window.addEventListener('load', () => {
    const heroTitle = document.querySelector('.hero-title');
    const originalText = heroTitle.textContent;
    setTimeout(() => {
        typeWriter(heroTitle, originalText, 150);
    }, 500);
});

// Add navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(26, 26, 26, 0.98)';
    } else {
        navbar.style.background = 'rgba(26, 26, 26, 0.95)';
    }
});

// Add hover effects for skill items
document.querySelectorAll('.skill-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
        const icon = item.querySelector('.skill-icon i');
        icon.style.transform = 'scale(1.2) rotateY(180deg)';
    });
    
    item.addEventListener('mouseleave', () => {
        const icon = item.querySelector('.skill-icon i');
        icon.style.transform = 'scale(1) rotateY(0deg)';
    });
});

// Add click effect for buttons
document.querySelectorAll('.btn-primary, .btn-secondary, .social-link').forEach(button => {
    button.addEventListener('click', function(e) {
        let ripple = document.createElement('span');
        let rect = this.getBoundingClientRect();
        let size = Math.max(rect.width, rect.height);
        let x = e.clientX - rect.left - size / 2;
        let y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple effect styles
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
    
    .btn-primary, .btn-secondary, .social-link {
        position: relative;
        overflow: hidden;
    }
    
    .skill-icon i {
        transition: transform 0.3s ease;
    }
`;
document.head.appendChild(rippleStyle);