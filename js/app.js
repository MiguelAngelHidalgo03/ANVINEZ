/* ANVINEZ · Presentación visual, HTML / CSS / JS. No realiza envíos. */
(() => {
  'use strict';

  // Contenido de demostración: los títulos descriptivos, precios y estados
  // deben ser confirmados por ANVINEZ antes de publicar la web.
  const artworks = [
    {
      id: 'respect-kids', title: 'Respect Kids', image: 'assets/respect-kids.webp',
      alt: 'Dos figuras infantiles con pequeños trazos multicolor sobre papel claro.',
      description: 'Dos figuras enfrentadas, realizadas mediante múltiples líneas y pequeños toques de color.',
      sold: false, kind: 'Pintura'
    },
    {
      id: 'game-over', title: 'Game Over', image: 'assets/game-over.webp',
      alt: 'Figura recostada y expresiva con las palabras Game Over.',
      description: 'Figura recostada de mirada frontal. La composición combina trazos expresivos y una paleta vibrante.',
      sold: false, kind: 'Pintura'
    },
    {
      id: 'estrella', title: 'Estrella de Levante', image: 'assets/estrella-de-levante.webp',
      alt: 'Botella antigua de Estrella de Levante en tonalidades rojizas y ocres.',
      description: 'Representación de una botella antigua sobre un fondo con manchas y transparencias de color.',
      sold: true, kind: 'Pintura'
    },
    {
      id: 'retrato-azul', title: 'Retrato azul', image: 'assets/retrato-azul.webp',
      alt: 'Retrato de figura sacando la lengua, con fondo azul y pinceladas multicolores.',
      description: 'Retrato frontal de una figura con expresión traviesa. Un fondo azul contrasta con trazos de muchos colores.',
      sold: false, kind: 'Pintura'
    },
    {
      id: 'reposo', title: 'En reposo', image: 'assets/reposo.webp',
      alt: 'Figura con el rostro apoyado sobre un brazo y fondo verde.',
      description: 'Figura con el rostro apoyado en el brazo, construida a partir de capas de pinceladas y tonos verdes.',
      sold: false, kind: 'Pintura'
    }
  ];
  const theme = document.body.dataset.theme || 'editorial';
  const gallery = document.getElementById('art-grid');
  const workDialog = document.getElementById('work-dialog');
  const contactDialog = document.getElementById('contact-dialog');
  let returnFocus = null;

  function cardMarkup(work, i) {
    const badge = `<span class="work-status ${work.sold ? 'is-sold' : ''}">${work.sold ? 'Vendida' : 'Disponible'}</span>`;
    const photo = `<img src="${work.image}" alt="${work.alt}" loading="lazy" decoding="async">`;
    const opening = `<button type="button" class="work-card reveal ${work.sold ? 'work-card--sold' : ''}" data-work="${work.id}" data-sold="${work.sold}" aria-label="Ver ficha de ${work.title}">`;
    if (theme === 'manifesto') {
      return `${opening}<span class="work-card__number">AN/${String(i+1).padStart(2,'0')}</span>
        <span class="work-card__image">${photo}<span class="work-card__flash">VER OBRA ↗</span></span>
        <span class="work-card__details"><span><strong>${work.title}</strong><small>${work.kind} · ${work.sold ? 'Vendida' : 'Disponible'}</small></span><span class="work-card__arrow">↗</span></span></button>`;
    }
    if (theme === 'nocturno') {
      return `${opening}<span class="work-card__image">${photo}</span>
        <span class="work-card__details"><span><small>OBRA ${String(i+1).padStart(2,'0')} / ${work.sold ? 'VENDIDA' : 'DISPONIBLE'}</small><strong>${work.title}</strong></span><span class="work-card__arrow">↗</span></span></button>`;
    }
    if (theme === 'atelier') {
      return `${opening}<span class="work-card__image">${photo}</span>
        <span class="work-card__details"><span><small>ANV — ${String(i+1).padStart(2,'0')}</small><strong>${work.title}</strong></span>${badge}</span></button>`;
    }
    return `${opening}<span class="work-card__image">${photo}<span class="work-card__discover">VER OBRA ↗</span></span>
      <span class="work-card__details"><span><small>OBRA ${String(i+1).padStart(2,'0')} / ${work.kind}</small><strong>${work.title}</strong></span>${badge}</span></button>`;
  }

  function observeCards() {
    const cards = document.querySelectorAll('.reveal:not(.is-visible)');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      cards.forEach(card => card.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .04, rootMargin: '60px 0px 60px 0px' });
    cards.forEach(card => observer.observe(card));
  }

  if (gallery) {
    gallery.innerHTML = artworks.map(cardMarkup).join('');
    observeCards();
  }
  document.querySelectorAll('[data-artwork-count]').forEach(el => {
    el.textContent = String(artworks.length).padStart(2, '0');
  });

  document.querySelectorAll('[data-filter]').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelectorAll('[data-filter]').forEach(btn => {
        const active = btn === button;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
      document.querySelectorAll('.work-card').forEach(card => {
        const sold = card.dataset.sold === 'true';
        card.hidden = (button.dataset.filter === 'Disponibles' && sold) || (button.dataset.filter === 'Vendidas' && !sold);
        if (!card.hidden) card.classList.add('is-visible');
      });
    });
  });

  const modalOpen = () => (workDialog && workDialog.open) || (contactDialog && contactDialog.open);
  function show(dialog) {
    if (!dialog || dialog.open) return;
    if (!modalOpen()) returnFocus = document.activeElement;
    dialog.showModal();
    document.body.classList.add('dialog-open');
  }
  function close(dialog) { if (dialog && dialog.open) dialog.close(); }

  function showInquiry(work) {
    const form = document.getElementById('inquiry-form');
    if (!form) return;
    form.reset();
    form.querySelector('[name="work_id"]').value = work ? work.id : '';
    document.getElementById('inquiry-work').textContent = work ? `Consulta por «${work.title}»` : 'Consulta general';
    const status = document.getElementById('form-status');
    status.hidden = true;
    status.textContent = '';
    const restoreTarget = returnFocus;
    if (workDialog && workDialog.open) close(workDialog);
    show(contactDialog);
    if (work) returnFocus = restoreTarget;
  }

  function openArtwork(id) {
    const work = artworks.find(item => item.id === id);
    if (!work || !workDialog) return;
    const image = workDialog.querySelector('[data-detail-image]');
    image.src = work.image;
    image.alt = work.alt;
    workDialog.querySelector('[data-detail-title]').textContent = work.title;
    workDialog.querySelector('[data-detail-category]').textContent = `ANVINEZ / ${work.kind}`;
    workDialog.querySelector('[data-detail-description]').textContent = work.description;
    workDialog.querySelector('[data-detail-price]').textContent = work.sold ? 'Vendida' : 'Precio a consultar · Disponible';
    const interest = workDialog.querySelector('[data-detail-interest]');
    interest.textContent = work.sold ? 'CONSULTAR OBRAS SIMILARES ↗' : 'ME INTERESA ESTA OBRA ↗';
    interest.onclick = () => showInquiry(work);
    show(workDialog);
  }

  document.addEventListener('click', event => {
    const card = event.target.closest('[data-work]');
    if (card) openArtwork(card.dataset.work);
    if (event.target.closest('[data-contact]')) showInquiry(null);
    const closeButton = event.target.closest('[data-close-dialog]');
    if (closeButton) close(closeButton.closest('dialog'));
  });

  [workDialog, contactDialog].forEach(dialog => {
    if (!dialog) return;
    dialog.addEventListener('click', e => {
      if (e.target === dialog) close(dialog);
    });
    dialog.addEventListener('close', () => {
      if (!modalOpen()) {
        document.body.classList.remove('dialog-open');
        if (returnFocus && document.contains(returnFocus)) returnFocus.focus();
      }
    });
  });

  const form = document.getElementById('inquiry-form');
  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      // Nunca se envían, guardan ni registran los datos de este formulario.
      form.reset();
      const status = document.getElementById('form-status');
      status.hidden = false;
      status.textContent = 'Vista previa: así se mostraría la confirmación. No se ha enviado ningún mensaje.';
    });
  }
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = String(new Date().getFullYear()));
})();
