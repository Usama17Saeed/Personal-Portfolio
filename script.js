
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => preloader.classList.add('hidden'), 300);
  }
});


const progressBar = document.getElementById('progressBar');

function updateProgressBar() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = `${pct}%`;
}
window.addEventListener('scroll', updateProgressBar);
updateProgressBar();


const glowOrbs = document.querySelectorAll('.glow-orb');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    glowOrbs.forEach((orb, i) => {
      const speed = 0.05 + i * 0.03;
      orb.style.transform = `translateY(${scrollY * speed}px)`;
    });
  });
}


const heroSection = document.getElementById('heroSection');
const heroSpotlight = document.getElementById('heroSpotlight');

if (heroSection && !prefersReducedMotion) {
  heroSection.addEventListener('mousemove', (e) => {
    const rect = heroSection.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    heroSpotlight.style.setProperty('--spot-x', `${x}%`);
    heroSpotlight.style.setProperty('--spot-y', `${y}%`);
  });
}


const projectCards = document.querySelectorAll('.project-card');

if (!prefersReducedMotion) {
  projectCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((y / rect.height) - 0.5) * -8;
      const rotateY = ((x / rect.width) - 0.5) * 8;
      card.style.transform = `translateY(-6px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0) rotateX(0) rotateY(0)';
    });
  });
}


document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function (e) {
    const rect = this.getBoundingClientRect();
    const ripple = document.createElement('span');
    const size = Math.max(rect.width, rect.height);

    ripple.classList.add('ripple');
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;

    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});


const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('active');
  navToggle.classList.toggle('active', isOpen);
  navToggle.setAttribute('aria-expanded', isOpen);
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});


const sections = document.querySelectorAll('main .section, .hero');
const navLinkEls = document.querySelectorAll('.nav__link');

function setActiveLink() {
  let current = '';
  const scrollPos = window.scrollY + 140;

  sections.forEach(section => {
    if (section.id && scrollPos >= section.offsetTop) {
      current = section.id;
    }
  });

  navLinkEls.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}

window.addEventListener('scroll', setActiveLink);
setActiveLink();

/* =========================================================
   NAV BACKGROUND ON SCROLL + BACK TO TOP VISIBILITY
========================================================= */
const nav = document.getElementById('nav');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY > 40;
  nav.style.borderBottomColor = scrolled ? 'rgba(231,236,245,0.14)' : 'rgba(231,236,245,0.07)';
  nav.classList.toggle('scrolled', scrolled);
  backToTop.classList.toggle('visible', window.scrollY > 500);
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Stagger siblings slightly for a smoother group reveal
      const delay = [...entry.target.parentElement.children].indexOf(entry.target) * 60;
      setTimeout(() => entry.target.classList.add('in-view'), delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));


const roles = [
  'Full-Stack Developer',
  'CS Student',
  'AI & ML Enthusiast',
  'Problem Solver'
];
const roleTextEl = document.getElementById('roleText');
let roleIndex = 0;

function typeRole(text, callback) {
  let i = 0;
  roleTextEl.textContent = '';
  const interval = setInterval(() => {
    roleTextEl.textContent += text.charAt(i);
    i++;
    if (i >= text.length) {
      clearInterval(interval);
      setTimeout(callback, 1800);
    }
  }, 45);
}

function eraseRole(callback) {
  const interval = setInterval(() => {
    const current = roleTextEl.textContent;
    roleTextEl.textContent = current.slice(0, -1);
    if (roleTextEl.textContent.length === 0) {
      clearInterval(interval);
      callback();
    }
  }, 25);
}

function cycleRoles() {
  typeRole(roles[roleIndex], () => {
    eraseRole(() => {
      roleIndex = (roleIndex + 1) % roles.length;
      cycleRoles();
    });
  });
}

// Start cycling after the initial fade-up animation finishes
setTimeout(cycleRoles, 1200);


const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const formSuccess = document.getElementById('formSuccess');

function showError(input, errorEl, message) {
  input.classList.add('invalid');
  errorEl.textContent = message;
}

function clearError(input, errorEl) {
  input.classList.remove('invalid');
  errorEl.textContent = '';
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  let valid = true;

  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const messageError = document.getElementById('messageError');

  if (nameInput.value.trim().length < 2) {
    showError(nameInput, nameError, 'Please enter your name.');
    valid = false;
  } else {
    clearError(nameInput, nameError);
  }

  if (!isValidEmail(emailInput.value.trim())) {
    showError(emailInput, emailError, 'Please enter a valid email address.');
    valid = false;
  } else {
    clearError(emailInput, emailError);
  }

  if (messageInput.value.trim().length < 10) {
    showError(messageInput, messageError, 'Message should be at least 10 characters.');
    valid = false;
  } else {
    clearError(messageInput, messageError);
  }

  if (!valid) {
    formSuccess.classList.remove('show');
    return;
  }

  // Simulate a successful submission (no backend wired up)
  formSuccess.textContent = `Thanks, ${nameInput.value.trim()}! Your message has been sent.`;
  formSuccess.classList.add('show');
  form.reset();

  setTimeout(() => formSuccess.classList.remove('show'), 5000);
});

// Clear individual field errors as the user types
[nameInput, emailInput, messageInput].forEach(input => {
  input.addEventListener('input', () => {
    input.classList.remove('invalid');
  });
});


document.getElementById('resumeBtn').addEventListener('click', (e) => {
  e.preventDefault();

  window.open(
    'https://drive.google.com/uc?export=download&id=19DAylcoq5XkXVgVSGL3hdL3-8KgXRRlO',
    '_blank'
  );
});


document.getElementById('year').textContent = new Date().getFullYear();
