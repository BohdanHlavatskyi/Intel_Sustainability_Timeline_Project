const cards = document.querySelectorAll('.timeline-card');

cards.forEach((card) => {
  card.addEventListener('click', () => {
    card.classList.toggle('expanded');
  });
});
