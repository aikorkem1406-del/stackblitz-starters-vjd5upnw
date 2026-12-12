(() => {
  'use strict';
  const themeToggle = document.getElementById('themeToggle');
  const backToTop = document.getElementById('backToTop');
  const modal = document.getElementById('characterModal');
  const modalName = document.getElementById('modalName');
  const modalDescription = document.getElementById('modalDescription');
  const closeButton = modal?.querySelector('[data-close-modal]');
  const characters = {
    jake: { name: 'Джейк Салли', description: 'Бывший морской пехотинец, который прибывает на Пандору и постепенно узнаёт культуру народа на’ви. Его история связана с выбором, ответственностью и защитой нового дома.' },
    neytiri: { name: 'Нейтири', description: 'Воительница народа на’ви и дочь вождя клана Оматикайя. Она знакомит Джейка с обычаями своего народа и помогает ему понять связь на’ви с природой.' },
    grace: { name: 'Грейс Огустин', description: 'Учёная, которая изучает Пандору и её живую природу. Она руководит научной работой и стремится лучше понять мир и его обитателей.' }
  };

  let savedTheme = null;
  try { savedTheme = localStorage.getItem('pandora-theme'); } catch (_) {}
  function setTheme(theme) {
    const light = theme === 'light';
    document.body.classList.toggle('light-theme', light);
    if (themeToggle) {
      themeToggle.textContent = light ? '☾ Тёмная тема' : '☀ Светлая тема';
      themeToggle.setAttribute('aria-pressed', String(light));
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = light ? '#EAF5F2' : '#071A24';
  }
  setTheme(savedTheme === 'light' ? 'light' : 'dark');
  themeToggle?.addEventListener('click', () => {
    const next = document.body.classList.contains('light-theme') ? 'dark' : 'light';
    setTheme(next);
    try { localStorage.setItem('pandora-theme', next); } catch (_) {}
  });

  let scrollPending = false;
  window.addEventListener('scroll', () => {
    if (scrollPending) return;
    scrollPending = true;
    requestAnimationFrame(() => {
      backToTop?.classList.toggle('visible', window.scrollY > 350);
      scrollPending = false;
    });
  }, { passive: true });
  backToTop?.addEventListener('click', () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });

  let lastFocus = null;
  function openCharacter(key) {
    const item = characters[key];
    if (!item || !modal) return;
    lastFocus = document.activeElement;
    modalName.textContent = item.name;
    modalDescription.textContent = item.description;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeButton?.focus();
  }
  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lastFocus?.focus?.();
  }
  document.querySelectorAll('[data-character]').forEach(card => {
    card.addEventListener('click', () => openCharacter(card.dataset.character));
    card.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openCharacter(card.dataset.character);
      }
    });
  });
  closeButton?.addEventListener('click', closeModal);
  modal?.addEventListener('click', event => { if (event.target === modal) closeModal(); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && modal?.classList.contains('is-open')) closeModal();
  });
})();
