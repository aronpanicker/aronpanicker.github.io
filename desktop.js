(() => {
  'use strict';
  document.documentElement.classList.add('js');

  const clocks = document.querySelectorAll('[data-linz-clock]');
  const viennaTime = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Vienna', hour: '2-digit', minute: '2-digit', hour12: false
  });
  const updateClock = () => {
    const now = new Date();
    clocks.forEach(clock => {
      clock.textContent = viennaTime.format(now);
      clock.dateTime = now.toISOString();
      clock.title = 'Local time in Linz, Austria';
    });
  };
  updateClock();
  if (clocks.length) window.setInterval(updateClock, 60000);

  document.querySelectorAll('[data-window-toggle]').forEach(button => {
    const content = document.getElementById(button.dataset.windowToggle);
    if (!content) return;
    const originalLabel = button.getAttribute('aria-label');
    button.addEventListener('click', () => {
      const expanded = button.getAttribute('aria-expanded') === 'true';
      content.hidden = expanded;
      button.setAttribute('aria-expanded', String(!expanded));
      button.setAttribute('aria-label', expanded ? originalLabel.replace('Minimize', 'Restore') : originalLabel);
      button.querySelector('span').textContent = expanded ? '+' : '_';
    });
  });

  document.querySelectorAll('[data-gallery]').forEach(gallery => {
    const photo = gallery.querySelector('[data-main-photo]');
    const caption = gallery.querySelector('[data-photo-caption]');
    const detail = gallery.querySelector('[data-photo-detail]');
    const counter = gallery.querySelector('[data-photo-count]');
    const choices = [...gallery.querySelectorAll('[data-photo-choice]')];
    choices.forEach((choice, index) => {
      choice.addEventListener('click', event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        photo.src = choice.dataset.displaySrc || choice.getAttribute('href');
        photo.alt = choice.dataset.alt;
        caption.textContent = choice.dataset.caption;
        detail.textContent = choice.dataset.detail;
        counter.textContent = `${index + 1} / ${choices.length}`;
        choices.forEach(item => {
          item.classList.toggle('is-selected', item === choice);
          if (item === choice) item.setAttribute('aria-current', 'true');
          else item.removeAttribute('aria-current');
        });
      });
    });
  });

  const applyGalleryFilter = () => {
    const filter = document.getElementById(window.location.hash.slice(1));
    if (filter instanceof HTMLInputElement && ['post-filter', 'photo-filter'].includes(filter.name)) filter.checked = true;
  };
  applyGalleryFilter();
  window.addEventListener('hashchange', applyGalleryFilter);

  const startMenu = document.querySelector('.start-menu');
  document.addEventListener('click', event => {
    if (startMenu && !startMenu.contains(event.target)) startMenu.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && startMenu?.open) {
      startMenu.open = false;
      startMenu.querySelector('summary').focus();
    }
  });

  const dialog = document.querySelector('.photo-dialog');
  if (dialog && typeof dialog.showModal === 'function') {
    let opener;
    let visiblePhotos = [];
    let activeIndex = 0;
    const photoLinks = [...document.querySelectorAll('.photo-open')];
    const filters = [...document.querySelectorAll('[data-photo-filter]')];
    const previous = dialog.querySelector('[data-photo-previous]');
    const next = dialog.querySelector('[data-photo-next]');
    const showPhoto = index => {
      activeIndex = Math.max(0, Math.min(index, visiblePhotos.length - 1));
      const link = visiblePhotos[activeIndex];
      const photo = dialog.querySelector('img');
      photo.src = link.getAttribute('href');
      photo.alt = link.querySelector('img').alt;
      dialog.querySelector('figcaption strong').textContent = link.dataset.title;
      dialog.querySelector('figcaption span').textContent = link.dataset.detail;
      dialog.querySelector('[data-viewer-count]').textContent = `${activeIndex + 1} / ${visiblePhotos.length}`;
      previous.disabled = activeIndex === 0;
      next.disabled = activeIndex === visiblePhotos.length - 1;
    };
    photoLinks.forEach(link => {
      link.addEventListener('click', event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        opener = link;
        const format = filters.find(filter => filter.checked)?.value || 'all';
        visiblePhotos = photoLinks.filter(photo => format === 'all' || photo.dataset.format === format);
        showPhoto(visiblePhotos.indexOf(link));
        dialog.showModal();
      });
    });
    previous.addEventListener('click', () => showPhoto(activeIndex - 1));
    next.addEventListener('click', () => showPhoto(activeIndex + 1));
    dialog.addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      showPhoto(activeIndex + (event.key === 'ArrowRight' ? 1 : -1));
    });
    dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
    dialog.addEventListener('close', () => opener?.focus());
  }
})();
