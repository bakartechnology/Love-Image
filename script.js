const loveMe = document.querySelector(".loveMe");
const times = document.querySelector("#times");

let lastClick = 0;
let totalLikes = 0;

loveMe.addEventListener("click", (e) => {
  const now = new Date().getTime();

  if (now - lastClick < 400) {
    burstHearts(e);
    playSound();
    glowEffect();
    lastClick = 0;
  } else {
    lastClick = now;
  }
});

function burstHearts(e) {
  const rect = loveMe.getBoundingClientRect();
  const baseX = e.clientX - rect.left;
  const baseY = e.clientY - rect.top;

  for (let i = 0; i < 6; i++) {
    createHeart(baseX, baseY);
  }

  times.innerText = ++totalLikes;
}

function createHeart(x, y) {
  const heart = document.createElement("i");
  heart.classList.add("fas", "fa-heart");

  const offsetX = (Math.random() - 0.5) * 80;
  const offsetY = (Math.random() - 0.5) * 80;

  heart.style.left = `${x + offsetX}px`;
  heart.style.top = `${y + offsetY}px`;

  loveMe.appendChild(heart);

  setTimeout(() => heart.remove(), 1000);
}

function glowEffect() {
  loveMe.classList.add("glow");
  setTimeout(() => loveMe.classList.remove("glow"), 300);
}
