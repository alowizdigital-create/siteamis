// Adresse email de destination des demandes de devis/contact.
// A remplacer par la vraie adresse de l'entreprise AMIS.
const CONTACT_EMAIL = 'contact@amis-exemple.com';

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initTabs();
  initProductReveal();
  initContactForm();
});

function initNav() {
  const toggle = document.querySelector('.nav__toggle');
  const links = document.querySelector('.nav__links');
  if (!toggle || !links) return;
  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
}

function initTabs() {
  const tabButtons = document.querySelectorAll('.tabs__btn');
  if (!tabButtons.length) return;

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => activateTab(btn.dataset.tab));
  });

  const params = new URLSearchParams(window.location.search);
  const requested = params.get('categorie');
  if (requested && document.getElementById(requested)) {
    activateTab(requested);
  }
}

function activateTab(id) {
  document.querySelectorAll('.tabs__btn').forEach((b) => {
    b.classList.toggle('is-active', b.dataset.tab === id);
  });
  document.querySelectorAll('.tabs__panel').forEach((p) => {
    p.classList.toggle('is-active', p.id === id);
  });
}

function initProductReveal() {
  const cards = document.querySelectorAll('.product-card');
  if (!cards.length) return;

  if (!('IntersectionObserver' in window)) {
    cards.forEach((card) => card.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  cards.forEach((card, i) => {
    card.style.transitionDelay = `${(i % 6) * 60}ms`;
    observer.observe(card);
  });
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const status = document.getElementById('form-status');

    const nom = form.nom.value.trim();
    const entreprise = form.entreprise.value.trim();
    const telephone = form.telephone.value.trim();
    const email = form.email.value.trim();
    const produitVal = form.produit.value.trim();
    const message = form.message.value.trim();

    if (!nom || !email || !message) {
      status.textContent = 'Merci de renseigner au minimum votre nom, votre email et votre message.';
      status.style.color = 'var(--color-primary)';
      status.classList.add('is-visible');
      return;
    }

    const subject = produitVal
      ? `Demande de devis - ${produitVal}`
      : 'Demande de contact - Site AMIS';

    const bodyLines = [
      `Nom : ${nom}`,
      entreprise ? `Entreprise : ${entreprise}` : null,
      telephone ? `Telephone : ${telephone}` : null,
      `Email : ${email}`,
      produitVal ? `Produit concerne : ${produitVal}` : null,
      '',
      message,
    ].filter(Boolean);

    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;

    window.location.href = mailtoUrl;

    status.textContent = 'Votre client mail va s\'ouvrir avec votre message pre-rempli. Il ne restera qu\'a l\'envoyer.';
    status.style.color = 'var(--color-steel)';
    status.classList.add('is-visible');
  });
}
