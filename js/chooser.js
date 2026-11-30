(() => {
  const conceptCards = document.querySelectorAll('.concept-card');
  conceptCards.forEach(card => card.addEventListener('pointermove', (e) => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${((e.clientX-rect.left)/rect.width*100).toFixed(1)}%`);
    card.style.setProperty('--my', `${((e.clientY-rect.top)/rect.height*100).toFixed(1)}%`);
  }));
})();
