const cards = document.querySelectorAll('.card');
const modal = document.getElementById('popup');
const title = document.getElementById('popup-title');
const info = document.getElementById('popup-info');
const closeBtn = document.querySelector('.close-btn');
const sound = document.getElementById('hoverSound');

cards.forEach(card => {
  card.addEventListener('click', () => {
    modal.style.display = 'flex';
    title.textContent = card.getAttribute('data-name');
    info.textContent = card.getAttribute('data-info');
  });

  card.addEventListener('mouseenter', () => {
    if (sound) {
      sound.currentTime = 0;
      sound.play();
    }
  });
});

closeBtn.onclick = () => {
  modal.style.display = 'none';
};

window.onclick = e => {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
};
