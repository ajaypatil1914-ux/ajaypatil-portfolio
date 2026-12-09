const menuButton = document.querySelector('.menu-btn');
const menu = document.querySelector('.nav-menu');

menuButton?.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav-menu a').forEach(link => {
  link.addEventListener('click', () => {
    menu.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

// Subtle reveal animations as sections enter the viewport.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

// Rotating role line in the hero.
const roleElement = document.getElementById('roleText');
const roles = ['IT STUDENT', 'ASPIRING DEVELOPER', 'CREATIVE THINKER', 'VISUAL STORYTELLER'];
let roleIndex = 0;
let characterIndex = roles[0].length;
let deleting = true;

function typeRole() {
  const current = roles[roleIndex];
  if (deleting) {
    characterIndex--;
    roleElement.textContent = current.slice(0, Math.max(0, characterIndex));
    if (characterIndex <= 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeRole, 350);
      return;
    }
  } else {
    const next = roles[roleIndex];
    characterIndex++;
    roleElement.textContent = next.slice(0, characterIndex);
    if (characterIndex >= next.length) {
      deleting = true;
      setTimeout(typeRole, 1450);
      return;
    }
  }
  setTimeout(typeRole, deleting ? 42 : 75);
}
setTimeout(typeRole, 1800);

// Cursor glow is desktop-only and purely decorative.
const glow = document.querySelector('.cursor-glow');
if (window.matchMedia('(pointer:fine)').matches) {
  window.addEventListener('pointermove', event => {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  }, { passive: true });
}

// Highlight the navigation item for the visible section.
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-item');
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(section => sectionObserver.observe(section));
