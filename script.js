(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const modal = document.getElementById('surpriseModal');
  const openButton = document.getElementById('surpriseButton');
  const closeButton = document.getElementById('modalClose');
  const modalContent = modal.querySelector('.modal-content');
  const confetti = document.getElementById('confetti');
  let previousFocus = null;

  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
  } else {
    document.querySelectorAll('.reveal').forEach(element => element.classList.add('visible'));
  }

  if (!reduceMotion) {
    const petals = document.getElementById('petals');
    for (let i = 0; i < 13; i++) {
      const petal = document.createElement('span');
      petal.className = 'petal';
      petal.textContent = i % 3 === 0 ? '♡' : '✿';
      petal.style.setProperty('--x', Math.random() * 100 + '%');
      petal.style.setProperty('--size', (9 + Math.random() * 12) + 'px');
      petal.style.setProperty('--drift', ((Math.random() - .5) * 180) + 'px');
      petal.style.setProperty('--duration', (13 + Math.random() * 16) + 's');
      petal.style.setProperty('--delay', (-Math.random() * 26) + 's');
      petals.appendChild(petal);
    }
  }

  function makeConfetti() {
    confetti.replaceChildren();
    if (reduceMotion) return;
    const icons = ['♡', '♥', '✦', '✿', '♡'];
    for (let i = 0; i < 65; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.textContent = icons[Math.floor(Math.random() * icons.length)];
      piece.style.color = ['#ffc9d5', '#ec9fb8', '#f3d9b8', '#fff1e0'][i % 4];
      piece.style.setProperty('--x', Math.random() * 100 + '%');
      piece.style.setProperty('--size', (12 + Math.random() * 21) + 'px');
      piece.style.setProperty('--duration', (3 + Math.random() * 3) + 's');
      piece.style.animationDelay = (Math.random() * 1.1) + 's';
      confetti.appendChild(piece);
    }
  }

  function openModal() {
    previousFocus = document.activeElement;
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    makeConfetti();
    modalContent.focus();
  }

  function closeModal() {
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    confetti.replaceChildren();
    if (previousFocus && typeof previousFocus.focus === 'function') previousFocus.focus();
  }

  openButton.addEventListener('click', openModal);
  closeButton.addEventListener('click', closeModal);
  modal.addEventListener('click', event => {
    if (event.target.dataset.close === 'true') closeModal();
  });
  document.addEventListener('keydown', event => {
    if (modal.getAttribute('aria-hidden') !== 'false') return;
    if (event.key === 'Escape') closeModal();
    if (event.key === 'Tab') {
      const focusables = [closeButton];
      const first = focusables[0];
      if (event.shiftKey || document.activeElement !== first) {
        event.preventDefault();
        first.focus();
      } else {
        event.preventDefault();
        first.focus();
      }
    }
  });
})();