/* ANVINEZ · Prototipos de presentación · JavaScript puro.
   No hay backend, pagos, cuentas ni envío de datos en esta maqueta. */
(() => {
  'use strict';

  const artworks = [
    {
      id: 'respect-kids',
      title: 'Respect Kids',
      category: 'Relatos',
      edition: 'Pieza 01',
      image: 'assets/respect-kids.jpg',
      alt: 'Dos personajes infantiles enfrentados, realizados con trazos y pequeñas manchas multicolor sobre fondo claro.',
      description: 'Una escena de tensión, infancia y gestos sin filtros. La superficie se construye a partir de cientos de marcas de color.',
      price: '640 €',
      sold: false
    },
    {
      id: 'game-over',
      title: 'Game Over',
      category: 'Relatos',
      edition: 'Pieza 02',
      image: 'assets/game-over.jpg',
      alt: 'Figura recostada que mira al espectador, pintada con pinceladas vibrantes y el texto Game Over.',
      description: 'Una mirada frontal y un cuerpo que parece desbordar la escena. El juego termina, la imagen permanece.',
      price: '520 €',
      sold: false
    },
    {
      id: 'estrella',
      title: 'Estrella de Levante',
      category: 'Objetos',
      edition: 'Pieza 03',
      image: 'assets/estrella-de-levante.jpg',
      alt: 'Representación pictórica en tonos tierra de una botella antigua de Estrella de Levante sobre fondo salpicado.',
      description: 'Una imagen cotidiana tratada como un pequeño icono. Memoria local y materia sobre papel.',
      price: '380 €',
      sold: true
    },
    {
      id: 'lengua',
      title: 'Lengua',
      category: 'Rostros',
      edition: 'Pieza 04',
      image: 'assets/retrato-azul.jpg',
      alt: 'Retrato expresivo de una criatura sacando la lengua, con un fondo de pinceladas azules.',
      description: 'La expresión se convierte en el centro del retrato. Una superficie densa, inquieta y luminosa.',
      price: '780 €',
      sold: false
    },
    {
      id: 'reposo',
      title: 'Reposo',
      category: 'Rostros',
      edition: 'Pieza 05',
      image: 'assets/reposo.jpg',
      alt: 'Retrato expresivo de una figura con el rostro apoyado en el brazo sobre un fondo verde.',
      description: 'Una figura se sostiene sobre el gesto mínimo. El color se acumula hasta hacer visible la emoción.',
      price: '730 €',
      sold: false
    }
  ];

  const gallery = document.getElementById('art-grid');
  const theme = document.body.dataset.theme || 'editorial';
  const introTitle = document.querySelector('[data-artwork-count]');
  if (introTitle) introTitle.textContent = String(artworks.length).padStart(2, '0');

  function renderCard(work, index) {
    const sold = work.sold ? '<span class="work-status is-sold">Ejemplo · Vendida</span>' : '<span class="work-status">Disponible</span>';
    const image = `<img src="${work.image}" alt="${work.alt}" loading="lazy" decoding="async">`;
    if (theme === 'manifesto') {
      return `<button type="button" class="work-card reveal" data-work="${work.id}" data-category="${work.category}">
        <span class="work-card__number">AN/${String(index + 1).padStart(2, '0')}</span>
        <span class="work-card__image">${image}<span class="work-card__flash">VER FICHA ↗</span></span>
        <span class="work-card__details"><span><strong>${work.title}</strong><small>${work.category} / ${work.edition}</small></span><span class="work-card__arrow">↗</span></span>
      </button>`;
    }
    if (theme === 'nocturno') {
      return `<button type="button" class="work-card reveal" data-work="${work.id}" data-category="${work.category}">
        <span class="work-card__image">${image}</span>
        <span class="work-card__details"><span><small>${work.edition} / ${work.category}</small><strong>${work.title}</strong></span><span class="work-card__arrow">↗</span></span>
      </button>`;
    }
    return `<button type="button" class="work-card reveal" data-work="${work.id}" data-category="${work.category}">
      <span class="work-card__image">${image}<span class="work-card__discover">EXPLORAR OBRA ↗</span></span>
      <span class="work-card__details"><span><small>${work.edition} — ${work.category}</small><strong>${work.title}</strong></span>${sold}</span>
    </button>`;
  }

  function attachRevealObserver() {
    const items = document.querySelectorAll('.reveal:not(.is-visible)');
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach(el => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '20px 0px 30px 0px' });
    items.forEach(el => observer.observe(el));
  }

  if (gallery) {
    gallery.innerHTML = artworks.map(renderCard).join('');
    attachRevealObserver();
  }

  document.querySelectorAll('[data-filter]').forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach(btn => {
        const active = btn === button;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
      document.querySelectorAll('.work-card').forEach(card => {
        const show = filter === 'Todas' || card.dataset.category === filter;
        card.hidden = !show;
        if (show) card.classList.add('is-visible');
      });
    });
  });

  const workDialog = document.getElementById('work-dialog');
  const contactDialog = document.getElementById('contact-dialog');
  let previouslyFocused = null;

  function show(dialog) {
    if (!dialog) return;
    previouslyFocused = document.activeElement;
    dialog.showModal();
    document.body.classList.add('dialog-open');
  }
  function close(dialog) {
    if (dialog && dialog.open) dialog.close();
  }

  function showInquiry(work) {
    const form = document.getElementById('inquiry-form');
    if (!form) return;
    form.reset();
    form.querySelector('[name="work_id"]').value = work ? work.id : '';
    const workLabel = document.getElementById('inquiry-work');
    if (workLabel) workLabel.textContent = work ? `Consulta por: «${work.title}»` : 'Consulta general sobre la obra';
    const status = document.getElementById('form-status');
    if (status) { status.textContent = ''; status.hidden = true; }
    show(contactDialog);
  }

  function openArtwork(id) {
    const work = artworks.find(item => item.id === id);
    if (!work || !workDialog) return;
    const image = workDialog.querySelector('[data-detail-image]');
    image.src = work.image;
    image.alt = work.alt;
    workDialog.querySelector('[data-detail-title]').textContent = work.title;
    workDialog.querySelector('[data-detail-category]').textContent = `${work.edition} / ${work.category}`;
    workDialog.querySelector('[data-detail-description]').textContent = work.description;
    workDialog.querySelector('[data-detail-price]').textContent = work.sold ? 'Vendida · estado de ejemplo' : `${work.price} · precio de ejemplo`;
    const interest = workDialog.querySelector('[data-detail-interest]');
    interest.textContent = work.sold ? 'Consultar por obras similares ↗' : 'Me interesa esta obra ↗';
    interest.onclick = () => { close(workDialog); showInquiry(work); };
    show(workDialog);
  }

  document.addEventListener('click', event => {
    const workCard = event.target.closest('[data-work]');
    if (workCard) openArtwork(workCard.dataset.work);
    const contactButton = event.target.closest('[data-contact]');
    if (contactButton) showInquiry(null);
    const closeButton = event.target.closest('[data-close-dialog]');
    if (closeButton) close(closeButton.closest('dialog'));
  });

  [workDialog, contactDialog].forEach(dialog => {
    if (!dialog) return;
    dialog.addEventListener('click', event => { if (event.target === dialog) close(dialog); });
    dialog.addEventListener('close', () => {
      document.body.classList.remove('dialog-open');
      if (previouslyFocused && document.contains(previouslyFocused)) previouslyFocused.focus();
    });
  });

  const form = document.getElementById('inquiry-form');
  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const status = document.getElementById('form-status');
      status.hidden = false;
      status.textContent = '✓ Vista previa: el formulario funciona visualmente, pero todavía NO envía ni guarda mensajes.';
      form.reset();
    });
  }

  const year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());
})();
