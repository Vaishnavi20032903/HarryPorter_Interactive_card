const imageSets = [
  ["h.png", "hermione.png", "ron1.png"],  // For first card
  ["ron.png", "harry2.png", "img6.png"]   // For second card
];

let rotateAngle = 0;
let rotationInterval;

function openPopup(index) {
  // Play sound
  const sound = document.getElementById("hoverSound");
  sound.currentTime = 0;
  sound.play();

  // Load images into carousel
  const carousel = document.getElementById("carousel");
  carousel.innerHTML = ""; // Clear existing
  imageSets[index].forEach(src => {
    const img = document.createElement("img");
    img.src = src;
    carousel.appendChild(img);
  });

  // Start 3D rotation
  rotateAngle = 0;
  rotationInterval = setInterval(() => {
    rotateAngle += 1;
    carousel.style.transform = `rotateY(${rotateAngle}deg)`;
  }, 30);

  document.getElementById("popupModal").style.display = "flex";
}

function closePopup() {
  clearInterval(rotationInterval);
  document.getElementById("popupModal").style.display = "none";
}
