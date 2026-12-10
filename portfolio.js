'use strict';
(function initSerifIndex() {
  const itemsWrap = document.getElementById('portfolio-items');
  if (!itemsWrap) return;

  const projects = Array.from(itemsWrap.querySelectorAll('.project'));

  function makeSvg(pathD, cls) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 16 16');
    svg.setAttribute('width', '15');
    svg.setAttribute('height', '15');
    svg.setAttribute('aria-hidden', 'true');
    svg.classList.add(cls);
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('fill', 'currentColor');
    path.setAttribute('d', pathD);
    svg.append(path);
    return svg;
  }

  projects.forEach((card, idx) => {
    const head = card.querySelector('.project-head');
    if (!head) return;

    const num = document.createElement('span');
    num.className = 'idx-num';
    num.textContent = card.dataset.num || String(idx + 1).padStart(2, '0');
    head.prepend(num);

    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'idx-toggle';
    toggle.setAttribute('aria-expanded', String(card.classList.contains('is-open')));
    toggle.setAttribute('aria-label', 'Toggle project details');
    toggle.append(
      makeSvg('M7.25 2.5h1.5v4.75H13.5v1.5H8.75v4.75h-1.5V8.75H2.5v-1.5h4.75z', 'icon-plus'),
      makeSvg('M2.5 7.25h11v1.5h-11z', 'icon-minus')
    );
    head.append(toggle);

    head.addEventListener('click', event => {
      if (event.target.closest('a')) return;
      const isOpen = card.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
  });

  // Lightbox modal
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCaption = document.getElementById('lightbox-caption');
  const lbVisit = document.getElementById('lightbox-visit');
  const lbClose = document.getElementById('lightbox-close');

  function openLightbox(card) {
    if (!lightbox || !lbImg) return;
    const img = card.querySelector('.project-shot img');
    if (!img) return;
    const title = card.querySelector('.project-head h3')?.textContent || '';
    const link = card.querySelector('.project-links a');
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    if (lbCaption) lbCaption.textContent = title;
    if (lbVisit) {
      if (link) {
        lbVisit.href = link.href;
        lbVisit.hidden = false;
      } else {
        lbVisit.hidden = true;
      }
    }
    lightbox.hidden = false;
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    if (lbImg) lbImg.src = '';
  }

  projects.forEach(card => {
    const zoom = card.querySelector('.shot-zoom');
    if (zoom) zoom.addEventListener('click', () => openLightbox(card));
    const staticShot = card.querySelector('div.project-shot');
    if (staticShot) staticShot.addEventListener('click', () => openLightbox(card));
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', event => {
      if (event.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeLightbox();
  });
})();
