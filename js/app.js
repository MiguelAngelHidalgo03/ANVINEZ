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
      sold: false, kind: 'Pintura', type: 'Figuras', profile: ['figura', 'vibrante', 'dinamico']
    },
    {
      id: 'game-over', title: 'Game Over', image: 'assets/game-over.webp',
      alt: 'Figura recostada y expresiva con las palabras Game Over.',
      description: 'Figura recostada de mirada frontal. La composición combina trazos expresivos y una paleta vibrante.',
      sold: false, kind: 'Pintura', type: 'Figuras', profile: ['figura', 'vibrante', 'dinamico'],
      priceNormal: 460, priceDiscount: 380 // Ejemplo ficticio de descuento
    },
    {
      id: 'estrella', title: 'Estrella de Levante', image: 'assets/estrella-de-levante.webp',
      alt: 'Botella antigua de Estrella de Levante en tonalidades rojizas y ocres.',
      description: 'Representación de una botella antigua sobre un fondo con manchas y transparencias de color.',
      sold: true, kind: 'Pintura', type: 'Objetos', profile: ['objeto', 'suave', 'sereno']
    },
    {
      id: 'retrato-azul', title: 'Retrato azul', image: 'assets/retrato-azul.webp',
      alt: 'Retrato de figura sacando la lengua, con fondo azul y pinceladas multicolores.',
      description: 'Retrato frontal de una figura con expresión traviesa. Un fondo azul contrasta con trazos de muchos colores.',
      sold: false, kind: 'Pintura', type: 'Retratos', profile: ['figura', 'vibrante', 'dinamico'],
      priceNormal: 320 // Ejemplo ficticio de precio normal
    },
    {
      id: 'reposo', title: 'En reposo', image: 'assets/reposo.webp',
      alt: 'Figura con el rostro apoyado sobre un brazo y fondo verde.',
      description: 'Figura con el rostro apoyado en el brazo, construida a partir de capas de pinceladas y tonos verdes.',
      sold: false, kind: 'Pintura', type: 'Retratos', profile: ['figura', 'suave', 'sereno']
    }
  ];
  const theme = document.body.dataset.theme || 'editorial';
  const gallery = document.getElementById('art-grid');
  const workDialog = document.getElementById('work-dialog');
  const contactDialog = document.getElementById('contact-dialog');
  let returnFocus = null;
  let expoDialog = null; // Visor inmersivo creado por JavaScript.

  const formatPrice = amount => new Intl.NumberFormat('es-ES', {
    style: 'currency', currency: 'EUR', maximumFractionDigits: 0
  }).format(amount);

  function cardPrice(work) {
    if (work.sold) return '';
    if (Number.isFinite(work.priceDiscount) && Number.isFinite(work.priceNormal)) {
      return `<span class="work-card__price"><del>${formatPrice(work.priceNormal)}</del> <b>${formatPrice(work.priceDiscount)}</b> <small>Ejemplo</small></span>`;
    }
    if (Number.isFinite(work.priceDiscount)) {
      return `<span class="work-card__price"><b>${formatPrice(work.priceDiscount)}</b> <small>Ejemplo</small></span>`;
    }
    if (Number.isFinite(work.priceNormal)) {
      return `<span class="work-card__price">${formatPrice(work.priceNormal)} <small>Ejemplo</small></span>`;
    }
    return '';
  }

  function cardMarkup(work, i) {
    const badge = `<span class="work-status ${work.sold ? 'is-sold' : ''}">${work.sold ? 'Vendida' : 'Disponible'}</span>`;
    const photo = `<img src="${work.image}" alt="${work.alt}" loading="lazy" decoding="async">`;
    const price = cardPrice(work);
    const opening = `<button type="button" class="work-card reveal ${work.sold ? 'work-card--sold' : ''}" data-work="${work.id}" data-sold="${work.sold}" aria-label="Ver ficha de ${work.title}">`;
    if (theme === 'manifesto') {
      return `${opening}<span class="work-card__number">AN/${String(i+1).padStart(2,'0')}</span>
        <span class="work-card__image">${photo}<span class="work-card__flash">VER OBRA ↗</span></span>
        <span class="work-card__details"><span><strong>${work.title}</strong><small>${work.kind} · ${work.sold ? 'Vendida' : 'Disponible'}</small></span><span class="work-card__arrow">↗</span></span>${price}</button>`;
    }
    if (theme === 'nocturno') {
      return `${opening}<span class="work-card__image">${photo}</span>
        <span class="work-card__details"><span><small>OBRA ${String(i+1).padStart(2,'0')} / ${work.sold ? 'VENDIDA' : 'DISPONIBLE'}</small><strong>${work.title}</strong></span><span class="work-card__arrow">↗</span></span>${price}</button>`;
    }
    if (theme === 'atelier') {
      return `${opening}<span class="work-card__image">${photo}</span>
        <span class="work-card__details"><span><small>ANV — ${String(i+1).padStart(2,'0')}</small><strong>${work.title}</strong></span>${badge}</span>${price}</button>`;
    }
    return `${opening}<span class="work-card__image">${photo}<span class="work-card__discover">VER OBRA ↗</span></span>
      <span class="work-card__details"><span><small>OBRA ${String(i+1).padStart(2,'0')} / ${work.kind}</small><strong>${work.title}</strong></span>${badge}</span>${price}</button>`;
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

  // Filtros combinables: disponibilidad + tipo de obra.
  const filters = document.querySelector('.filters');
  if (gallery && filters) {
    const tools = document.createElement('div');
    tools.className = 'discovery-tools';
    tools.innerHTML = `
      <label class="discovery-tools__select">TIPO DE OBRA
        <select id="type-filter" aria-label="Filtrar por tipo de obra">
          <option value="Todas">Todos los tipos</option>
          <option value="Retratos">Retratos</option>
          <option value="Figuras">Figuras</option>
          <option value="Objetos">Objetos</option>
        </select>
      </label>
      <button type="button" class="discovery-tools__button" data-toggle-quiz>✳ Encuentra tu obra</button>
      <button type="button" class="discovery-tools__button discovery-tools__button--outline" data-request-custom>Solicitar un encargo ↗</button>
    `;
    filters.insertAdjacentElement('afterend', tools);

    const quiz = document.createElement('section');
    quiz.className = 'quiz-panel';
    quiz.id = 'quiz-panel';
    quiz.hidden = true;
    quiz.setAttribute('aria-label', 'Descubre qué obras encajan con tus gustos');
    quiz.innerHTML = `
      <div class="quiz-panel__heading"><span>ANVINEZ / DESCUBRE TU OBRA</span><button type="button" data-close-quiz aria-label="Cerrar cuestionario">×</button></div>
      <h3>¿Qué obra conecta <em>contigo?</em></h3>
      <p>Responde tres preguntas y descubre dos pinturas que pueden gustarte.</p>
      <form id="art-quiz">
        <fieldset><legend>01 / ¿Qué te atrae más?</legend><div class="quiz-options">
          <label><input type="radio" name="motivo" value="figura" required> Personas y figuras</label>
          <label><input type="radio" name="motivo" value="objeto"> Objetos cotidianos</label>
        </div></fieldset>
        <fieldset><legend>02 / ¿Qué colores prefieres?</legend><div class="quiz-options">
          <label><input type="radio" name="color" value="vibrante" required> Colores intensos</label>
          <label><input type="radio" name="color" value="suave"> Tonos más suaves</label>
        </div></fieldset>
        <fieldset><legend>03 / ¿Qué sensación buscas?</legend><div class="quiz-options">
          <label><input type="radio" name="emocion" value="dinamico" required> Energía y movimiento</label>
          <label><input type="radio" name="emocion" value="sereno"> Calma y contemplación</label>
        </div></fieldset>
        <button type="submit" class="quiz-panel__submit">VER MIS OBRAS ↗</button>
      </form>
      <div class="quiz-results" id="quiz-results" role="status" aria-live="polite" hidden></div>
      <small>Recomendaciones de ejemplo · Las etiquetas deberán confirmarse con ANVINEZ.</small>
    `;
    tools.insertAdjacentElement('afterend', quiz);
    tools.querySelector('[data-toggle-quiz]').setAttribute('aria-controls', 'quiz-panel');
    tools.querySelector('[data-toggle-quiz]').setAttribute('aria-expanded', 'false');

    function updateGalleryFilter() {
      const active = document.querySelector('[data-filter].is-active')?.dataset.filter || 'Todas';
      const type = document.getElementById('type-filter').value;
      let visible = 0;
      document.querySelectorAll('.work-card').forEach(card => {
        const work = artworks.find(w => w.id === card.dataset.work);
        const matchesStatus = active === 'Todas' || (active === 'Vendidas' ? work.sold : !work.sold);
        const matchesType = type === 'Todas' || work.type === type;
        card.hidden = !(matchesStatus && matchesType);
        if (!card.hidden) { visible++; card.classList.add('is-visible'); }
      });
      let empty = document.getElementById('gallery-empty');
      if (!empty) {
        empty = document.createElement('p');
        empty.id = 'gallery-empty';
        empty.className = 'gallery-empty';
        gallery.insertAdjacentElement('afterend', empty);
      }
      empty.textContent = visible ? '' : 'No hay obras con estos filtros. Prueba otra selección.';
      empty.hidden = visible > 0;
    }
    filters.querySelectorAll('[data-filter]').forEach(button => {
      button.addEventListener('click', () => {
        filters.querySelectorAll('[data-filter]').forEach(btn => {
          const active = btn === button;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', String(active));
        });
        updateGalleryFilter();
      });
    });
    tools.querySelector('#type-filter').addEventListener('change', updateGalleryFilter);

    const quizToggle = tools.querySelector('[data-toggle-quiz]');
    function toggleQuiz(open) {
      quiz.hidden = !open;
      quizToggle.setAttribute('aria-expanded', String(open));
      if (open) { quiz.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      else quizToggle.focus();
    }
    quizToggle.addEventListener('click', () => toggleQuiz(quiz.hidden));
    quiz.querySelector('[data-close-quiz]').addEventListener('click', () => toggleQuiz(false));
    quiz.querySelector('#art-quiz').addEventListener('submit', event => {
      event.preventDefault();
      const values = [...new FormData(event.currentTarget).values()];
      const recommendations = artworks.filter(work => !work.sold).map(work => ({
        work, score: values.filter(value => work.profile.includes(value)).length
      })).sort((a, b) => b.score - a.score).slice(0, 2);
      const results = quiz.querySelector('#quiz-results');
      results.innerHTML = '<h4>Estas obras pueden interesarte</h4>' + recommendations.map(({work}) => `
        <button type="button" data-work="${work.id}" class="quiz-result" aria-label="Ver obra ${work.title}">
          <img src="${work.image}" alt="${work.alt}" loading="lazy">
          <span><b>${work.title}</b><small>VER OBRA ↗</small></span>
        </button>
      `).join('');
      results.hidden = false;
      results.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  // =============================================================
  // EXPERIENCIA ANVINEZ — sala inmersiva, móvil primero.
  // Una forma de presentar el arte sin imponer un discurso al artista.
  // No requiere servicios externos ni modifica index.html.
  // =============================================================
  if (gallery) {
    const palette = {
      'respect-kids': '#c88883',
      'game-over': '#ae725e',
      'estrella': '#b5854a',
      'retrato-azul': '#417ea3',
      'reposo': '#67916c'
    };
    const gallerySection = gallery.closest('.gallery-section');
    const invite = document.createElement('section');
    invite.className = 'immersive-invite';
    invite.setAttribute('aria-labelledby', 'immersive-invite-title');
    invite.innerHTML = `
      <div class="immersive-invite__content">
        <p class="immersive-invite__eyebrow"><span class="immersive-invite__spark">✳</span> ANVINEZ / EXPERIENCIA DIGITAL</p>
        <h2 id="immersive-invite-title">El arte, <em>sin distancia.</em></h2>
        <p class="immersive-invite__desc">Una pequeña exposición para recorrer obra a obra. En pantalla completa, a tu ritmo.</p>
        <div class="immersive-invite__actions">
          <button type="button" class="immersive-invite__cta" data-open-expo>ENTRAR EN LA EXPOSICIÓN <span aria-hidden="true">↗</span></button>
          <button type="button" class="immersive-invite__quiet" data-expo-surprise>OBRA SORPRESA ✳</button>
        </div>
        <p class="immersive-invite__hint">EN MÓVIL · DESLIZA PARA PASAR DE OBRA</p>
      </div>
      <div class="immersive-invite__visual" aria-hidden="true">
        <img class="immersive-invite__art immersive-invite__art--first" src="assets/retrato-azul.webp" alt="" loading="lazy" decoding="async">
        <img class="immersive-invite__art immersive-invite__art--second" src="assets/game-over.webp" alt="" loading="lazy" decoding="async">
        <span class="immersive-invite__number">01 / 05</span>
      </div>
    `;
    gallerySection?.insertAdjacentElement('beforebegin', invite);

    expoDialog = document.createElement('dialog');
    expoDialog.id = 'expo-dialog';
    expoDialog.className = 'expo-dialog';
    expoDialog.setAttribute('aria-label', 'Exposición digital ANVINEZ');
    expoDialog.innerHTML = `
      <div class="expo-shell">
        <div class="expo-ambient" aria-hidden="true"></div>
        <header class="expo-header">
          <span class="expo-brand">ANVINEZ<span class="expo-brand__symbol">✳</span></span>
          <span class="expo-header__label">SALA DIGITAL / <span data-expo-current>01</span> DE <span data-expo-total>05</span></span>
          <button type="button" class="expo-exit" data-expo-exit aria-label="Salir de la exposición">SALIR <span aria-hidden="true">×</span></button>
        </header>
        <div class="expo-stage" aria-label="Obra de la exposición">
          <button type="button" class="expo-arrow expo-arrow--previous" data-expo-prev aria-label="Obra anterior">←</button>
          <figure class="expo-art">
            <img class="expo-art__image" data-expo-image alt="">
            <figcaption class="expo-art__hint">DESLIZA PARA CAMBIAR DE OBRA <span aria-hidden="true">↔</span></figcaption>
          </figure>
          <button type="button" class="expo-arrow expo-arrow--next" data-expo-next aria-label="Obra siguiente">→</button>
        </div>
        <footer class="expo-footer">
          <div class="expo-footer__heading">
            <div class="expo-footer__meta"><span>ANVINEZ / OBRA</span><span data-expo-state></span></div>
            <h2 data-expo-title></h2>
            <p data-expo-description></p>
          </div>
          <div class="expo-footer__actions">
            <button type="button" class="expo-detail" data-expo-detail>VER FICHA ↗</button>
            <button type="button" class="expo-random" data-expo-random aria-label="Mostrar una obra aleatoria">✳ SORPRÉNDEME</button>
          </div>
          <div class="expo-progress" aria-hidden="true"><span data-expo-progress></span></div>
        </footer>
      </div>
    `;
    document.body.append(expoDialog);

    let currentIndex = 0;
    const twoDigits = num => String(num).padStart(2, '0');
    const expoImage = expoDialog.querySelector('[data-expo-image]');
    const expoStage = expoDialog.querySelector('.expo-stage');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function updateExhibit(index) {
      currentIndex = (index + artworks.length) % artworks.length;
      const work = artworks[currentIndex];
      expoDialog.style.setProperty('--expo-accent', palette[work.id] || '#c08f6a');
      expoDialog.style.setProperty('--expo-art-url', `url("${work.image}")`);
      expoImage.src = work.image;
      expoImage.alt = work.alt;
      expoDialog.querySelector('[data-expo-title]').textContent = work.title;
      expoDialog.querySelector('[data-expo-description]').textContent = work.description;
      expoDialog.querySelector('[data-expo-state]').textContent = work.sold ? 'VENDIDA' : 'DISPONIBLE';
      expoDialog.querySelector('[data-expo-current]').textContent = twoDigits(currentIndex + 1);
      expoDialog.querySelector('[data-expo-total]').textContent = twoDigits(artworks.length);
      expoDialog.querySelector('[data-expo-progress]').style.width = `${100 * (currentIndex + 1) / artworks.length}%`;
      expoDialog.querySelector('.expo-art').classList.remove('expo-art--enter');
      // Respetar las preferencias de reducción de movimiento.
      if (!reducedMotion.matches) {
        void expoDialog.querySelector('.expo-art').offsetWidth;
        expoDialog.querySelector('.expo-art').classList.add('expo-art--enter');
      }
      // Precarga ligera del siguiente cuadro para que el deslizamiento sea rápido.
      const preload = new Image();
      preload.src = artworks[(currentIndex + 1) % artworks.length].image;
    }

    function openExhibit(index = 0) {
      if (modalOpen()) return;
      updateExhibit(index);
      show(expoDialog);
    }

    document.querySelectorAll('[data-open-expo]').forEach(button => button.addEventListener('click', () => openExhibit(0)));
    document.querySelectorAll('[data-expo-surprise]').forEach(button => button.addEventListener('click', () => openExhibit(Math.floor(Math.random() * artworks.length))));
    expoDialog.querySelector('[data-expo-exit]').addEventListener('click', () => close(expoDialog));
    expoDialog.querySelector('[data-expo-prev]').addEventListener('click', () => updateExhibit(currentIndex - 1));
    expoDialog.querySelector('[data-expo-next]').addEventListener('click', () => updateExhibit(currentIndex + 1));
    expoDialog.querySelector('[data-expo-random]').addEventListener('click', () => {
      const offset = artworks.length > 1 ? 1 + Math.floor(Math.random() * (artworks.length - 1)) : 0;
      updateExhibit(currentIndex + offset);
    });
    expoDialog.querySelector('[data-expo-detail]').addEventListener('click', () => {
      const originalReturnFocus = returnFocus;
      const workId = artworks[currentIndex].id;
      close(expoDialog);
      openArtwork(workId);
      returnFocus = originalReturnFocus;
    });
    let touchOrigin = null;
    expoStage.addEventListener('touchstart', event => {
      if (event.touches.length !== 1) return;
      touchOrigin = { x: event.touches[0].clientX, y: event.touches[0].clientY };
    }, { passive: true });
    expoStage.addEventListener('touchend', event => {
      if (!touchOrigin || event.changedTouches.length !== 1) return;
      const deltaX = event.changedTouches[0].clientX - touchOrigin.x;
      const deltaY = event.changedTouches[0].clientY - touchOrigin.y;
      touchOrigin = null;
      if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY) * 1.3) {
        updateExhibit(currentIndex + (deltaX < 0 ? 1 : -1));
      }
    }, { passive: true });
    document.addEventListener('keydown', event => {
      if (!expoDialog.open) return;
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        updateExhibit(currentIndex + (event.key === 'ArrowRight' ? 1 : -1));
      }
    });
  }

  const modalOpen = () => (workDialog && workDialog.open) || (contactDialog && contactDialog.open) || Boolean(expoDialog?.open);
  function show(dialog, preserveReturnFocus = false) {
    if (!dialog || dialog.open) return;
    if (!modalOpen() && !preserveReturnFocus) returnFocus = document.activeElement;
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
    const switchingDialog = Boolean(workDialog?.open || expoDialog?.open);
    if (workDialog?.open) close(workDialog);
    if (expoDialog?.open) close(expoDialog);
    show(contactDialog, switchingDialog);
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
    const price = workDialog.querySelector('[data-detail-price]');
    if (work.sold) {
      price.textContent = 'Vendida';
    } else if (Number.isFinite(work.priceDiscount) && Number.isFinite(work.priceNormal)) {
      price.innerHTML = `<span class="discount-price"><del>${formatPrice(work.priceNormal)}</del><b>${formatPrice(work.priceDiscount)}</b></span><small class="price-note">Precios ficticios de demostración</small>`;
    } else if (Number.isFinite(work.priceDiscount) || Number.isFinite(work.priceNormal)) {
      const singlePrice = Number.isFinite(work.priceDiscount) ? work.priceDiscount : work.priceNormal;
      price.innerHTML = `${formatPrice(singlePrice)}<small class="price-note">Precio ficticio de demostración</small>`;
    } else {
      price.textContent = 'Precio a consultar · Disponible';
    }
    const interest = workDialog.querySelector('[data-detail-interest]');
    interest.textContent = work.sold ? 'CONSULTAR OBRAS SIMILARES ↗' : 'ME INTERESA ESTA OBRA ↗';
    interest.onclick = () => showInquiry(work);
    show(workDialog);
  }

  document.addEventListener('click', event => {
    const card = event.target.closest('[data-work]');
    if (card) openArtwork(card.dataset.work);
    if (event.target.closest('[data-contact]')) showInquiry(null);
    if (event.target.closest('[data-request-custom]')) {
      showInquiry(null);
      document.getElementById('inquiry-work').textContent = 'Solicitud de encargo personalizado';
      document.querySelector('#inquiry-form [name="mensaje"]').value =
        'Me gustaría consultar la posibilidad de encargar una obra. Tengo en mente estas medidas, colores y temática: ';
    }
    const closeButton = event.target.closest('[data-close-dialog]');
    if (closeButton) close(closeButton.closest('dialog'));
  });

  [workDialog, contactDialog, expoDialog].forEach(dialog => {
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
