/**
 * PORTFOLIO — SEYDINA ALIOU AMAR
 * script.js — Fichier JavaScript (vanilla uniquement)
 * Fonctionnalités : thème, filtres, validation, scroll, animations
 */

// ================================================
// 1. DARK / LIGHT MODE TOGGLE
// ================================================
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Charger préférence sauvegardée
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
  body.classList.add('light-mode');
  if (themeToggle) themeToggle.innerHTML = '<i class="bi bi-moon-stars-fill"></i>';
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    const isLight = body.classList.contains('light-mode');
    themeToggle.innerHTML = isLight
      ? '<i class="bi bi-moon-stars-fill"></i>'
      : '<i class="bi bi-sun-fill"></i>';
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  });
}

// ================================================
// 2. BOUTON RETOUR EN HAUT
// ================================================
const backToTopBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  if (!backToTopBtn) return;
  if (window.scrollY > 400) {
    backToTopBtn.classList.add('visible');
  } else {
    backToTopBtn.classList.remove('visible');
  }
});

if (backToTopBtn) {
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ================================================
// 3. ANIMATIONS AU SCROLL (Intersection Observer)
// ================================================
const animatedElements = document.querySelectorAll('.fade-in-up, .fade-in-left');

const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Délai en cascade selon la position
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 80);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animatedElements.forEach(el => observer.observe(el));
} else {
  animatedElements.forEach(el => el.classList.add('visible'));
}

// ================================================
// 4. FILTRES DYNAMIQUES DES PROJETS
// ================================================
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.projet-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Mise à jour boutons actifs
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const categorie = btn.dataset.filter;

    projectCards.forEach(card => {
      const match = categorie === 'all' || card.dataset.category === categorie;

      if (match) {
        card.style.display = 'flex';
        // Réanimer la carte
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
          card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, 50);
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// ================================================
// 5. VALIDATION DU FORMULAIRE DE CONTACT
// ================================================
const contactForm = document.querySelector('#contact-form');

function showFeedback(fieldId, type, message) {
  const field = document.querySelector(`#${fieldId}`);
  const feedback = field ? field.nextElementSibling : null;

  if (!field || !feedback) return;

  // Supprimer les classes précédentes
  field.classList.remove('is-valid', 'is-invalid');
  feedback.classList.remove('error', 'success');

  if (type === 'error') {
    field.classList.add('is-invalid');
    feedback.classList.add('error');
  } else {
    field.classList.add('is-valid');
    feedback.classList.add('success');
  }

  feedback.textContent = message;
  feedback.style.display = 'block';
}

function hideAllFeedback() {
  document.querySelectorAll('.form-feedback').forEach(f => {
    f.style.display = 'none';
    f.textContent = '';
  });
  document.querySelectorAll('.form-control, .form-select').forEach(f => {
    f.classList.remove('is-valid', 'is-invalid');
  });
}

// Validation en temps réel pour l'email
const emailInput = document.querySelector('#email');
if (emailInput) {
  emailInput.addEventListener('blur', () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const val = emailInput.value.trim();
    if (val && !emailRegex.test(val)) {
      showFeedback('email', 'error', 'Adresse email invalide.');
    } else if (val) {
      showFeedback('email', 'success', 'Email valide ✓');
    }
  });
}

if (contactForm) {
  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    hideAllFeedback();

    const nom = document.querySelector('#nom');
    const email = document.querySelector('#email');
    const sujet = document.querySelector('#sujet');
    const message = document.querySelector('#message');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let hasError = false;

    if (!nom || nom.value.trim() === '') {
      showFeedback('nom', 'error', 'Votre nom est requis.');
      hasError = true;
    } else {
      showFeedback('nom', 'success', '');
    }

    if (!email || email.value.trim() === '') {
      showFeedback('email', 'error', 'Votre email est requis.');
      hasError = true;
    } else if (!emailRegex.test(email.value.trim())) {
      showFeedback('email', 'error', 'Adresse email invalide.');
      hasError = true;
    } else {
      showFeedback('email', 'success', '');
    }

    if (!sujet || sujet.value === '') {
      showFeedback('sujet', 'error', 'Veuillez choisir un sujet.');
      hasError = true;
    }

    if (!message || message.value.trim().length < 10) {
      showFeedback('message', 'error', 'Message trop court (10 caractères min).');
      hasError = true;
    } else {
      showFeedback('message', 'success', '');
    }

    if (hasError) return;

    // Simuler envoi
    const submitBtn = contactForm.querySelector('.btn-submit');
    submitBtn.textContent = 'Envoi en cours...';
    submitBtn.disabled = true;

    setTimeout(() => {
      // Afficher alerte succès
      const successAlert = document.querySelector('#success-alert');
      if (successAlert) {
        successAlert.style.display = 'block';
        successAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      contactForm.reset();
      hideAllFeedback();
      submitBtn.textContent = 'Envoyer le message';
      submitBtn.disabled = false;

      // Masquer après 5s
      setTimeout(() => {
        if (successAlert) successAlert.style.display = 'none';
      }, 5000);
    }, 1500);
  });
}

// ================================================
// 6. BARRES DE PROGRESSION — ANIMATION AU SCROLL
// ================================================
const progressBars = document.querySelectorAll('.progress-bar');
if ('IntersectionObserver' in window) {
  const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const width = bar.getAttribute('data-width') || '0';
        bar.style.width = width + '%';
        progressObserver.unobserve(bar);
      }
    });
  }, { threshold: 0.3 });

  progressBars.forEach(bar => {
    const width = bar.style.width || '0%';
    bar.setAttribute('data-width', parseInt(width, 10) || 0);
    bar.style.width = '0%';
    progressObserver.observe(bar);
  });
} else {
  progressBars.forEach(bar => {
    const width = bar.style.width || '0%';
    bar.style.width = width;
  });
}

// ================================================
// 7. ACTIVE NAV LINK selon la page
// ================================================
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-link').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  } else {
    link.classList.remove('active');
  }
});

// Fermer le menu mobile après clic sur un lien
const navMenu = document.getElementById('navMenu');
if (navMenu && window.bootstrap) {
  document.querySelectorAll('#navMenu .nav-link').forEach(link => {
    link.addEventListener('click', () => {
      const isExpanded = window.getComputedStyle(navMenu).display !== 'none'
        && navMenu.classList.contains('show');
      if (isExpanded) {
        const collapse = window.bootstrap.Collapse.getOrCreateInstance(navMenu);
        collapse.hide();
      }
    });
  });
}

// ================================================
// 8. TYPER EFFECT (page accueil)
// ================================================
const typer = document.querySelector('#typer');
if (typer) {
  const texts = [
    'Étudiant en Administration Securité Réseaux.',
    'Passionné de Cybersécurité',
    'Futur Ingénieur Réseau'
  ];
  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const current = texts[textIndex];
    if (!isDeleting) {
      typer.textContent = current.substring(0, charIndex + 1);
      charIndex++;
      if (charIndex === current.length) {
        isDeleting = true;
        setTimeout(type, 1800);
        return;
      }
    } else {
      typer.textContent = current.substring(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
      }
    }
    setTimeout(type, isDeleting ? 60 : 100);
  }

  setTimeout(type, 800);
}

// Année dynamique dans le footer
const currentYear = document.getElementById('current-year');
if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

console.log('Portfolio de Seydina Aliou Amar — Chargé avec succès ✓');
