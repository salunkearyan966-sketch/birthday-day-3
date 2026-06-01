const memories = [
  "11 September SST College Very First Time When I Have Seen You Not Just Seen But Also felt for You!! ❤️",
  "First Time When You Messaged Me That 'kahi kaam Nasel Tar Aapn Sobt Jau sakto Aapn First Time Sobt Gelelo!!'🌸",
  "The Most Memorable Day was When You Holded My Hand CST vala Dayy!!✨",
  "Secret Note: 28 June is your birthday, And this is just a start will Make you the happiest!!! ❤️"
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