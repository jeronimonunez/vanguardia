const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
}

const revealNodes = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
  }
);

revealNodes.forEach((node) => observer.observe(node));

const shareButton = document.querySelector('#share-button');
const candidatePhoto = document.querySelector('.candidate-photo');

if (candidatePhoto) {
  candidatePhoto.addEventListener('error', () => {
    candidatePhoto.style.display = 'none';
  });
}

if (shareButton) {
  shareButton.addEventListener('click', async () => {
    const url = window.location.href;

    try {
      await navigator.clipboard.writeText(url);
      shareButton.textContent = 'Enlace copiado';
      setTimeout(() => {
        shareButton.textContent = 'Copiar enlace del sitio';
      }, 1800);
    } catch {
      shareButton.textContent = 'No se pudo copiar';
      setTimeout(() => {
        shareButton.textContent = 'Copiar enlace del sitio';
      }, 1800);
    }
  });
}
