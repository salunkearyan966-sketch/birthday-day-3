const memories = [
  "Shree, some people enter life like a normal moment, but slowly become the most special part of every day ❤️",
  "Your smile is one of those little things that can make even an ordinary day feel beautiful 🌸",
  "This is not just a memory box. It is a small place where I kept my care, my respect and my sweetest thoughts for you ✨",
  "Secret Note: 28 June is your birthday, but these days before it are my way of showing that you deserve to feel special every single day ❤️"
];

function openBox() {
  const box = document.querySelector(".gift-box");
  const cardsArea = document.getElementById("cardsArea");

  box.classList.add("open");

  setTimeout(() => {
    cardsArea.style.display = "flex";
  }, 600);
}

function showMemory(index) {
  const memoryText = document.getElementById("memoryText");

  memoryText.style.display = "block";
  memoryText.style.opacity = "0";

  setTimeout(() => {
    memoryText.innerHTML = memories[index];
    memoryText.style.opacity = "1";
  }, 250);
}

function createSparkle() {
  const sparkle = document.createElement("div");
  sparkle.classList.add("sparkle");

  const symbols = ["✨", "❤️", "🌸", "💖"];
  sparkle.innerHTML = symbols[Math.floor(Math.random() * symbols.length)];

  sparkle.style.left = Math.random() * 100 + "vw";
  sparkle.style.fontSize = Math.random() * 18 + 14 + "px";
  sparkle.style.animationDuration = Math.random() * 5 + 5 + "s";

  document.body.appendChild(sparkle);

  setTimeout(() => {
    sparkle.remove();
  }, 10000);
}

setInterval(createSparkle, 450);