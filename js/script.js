const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const container = document.getElementById("main-container");
const message = document.getElementById("message");

let scale = 1;
let attempts = 0;
let messageIndex = 0;

const messages = [
  "Acho que você apertou errado, te dou outra chance.",
  "O botão 'Yes!' significa 'Sim!', não esquece!",
  "Tem certeza disso?!",
  "Pensa bem, hein...",
];

function moveButton() {
  attempts++;

  const maxX = container.clientWidth - noBtn.offsetWidth;
  const maxY = container.clientHeight - noBtn.offsetHeight;

  const randomX = Math.random() * maxX;
  const randomY = Math.random() * maxY;

  noBtn.style.position = "absolute";
  noBtn.style.left = randomX + "px";
  noBtn.style.top = randomY + "px";

  // Crescimento progressivo forte
  if (attempts === 1) scale += 0.5;
  else if (attempts === 2) scale += .8;
  else if (attempts === 3) scale += 1;
  else if (attempts === 4) scale += 1.5;
  else scale += 3; // depois disso vira gigante mesmo

  yesBtn.style.transform = `scale(${scale})`;
  yesBtn.style.zIndex = "10";

  message.textContent = messages[messageIndex];
  messageIndex = (messageIndex + 1) % messages.length;
}

noBtn.addEventListener("mouseover", moveButton);
noBtn.addEventListener("click", moveButton);

// Clique no YES
yesBtn.addEventListener("click", () => {
  container.innerHTML = `
    <h1 style="font-size: 3rem; color: #d63384;">
      Eu SABIA que ia querer!!!
    </h1>
    <h2 style="font-size: 3rem; color: #d63384;">
      Eu amo muito você 💖
    </h2>
    <p style="margin-top: 1.5rem; font-size: 1.3rem;">
      Feliz 4 meses, minha gata.  
      Você é a melhor coisa que já me aconteceu.
    </p>
  `;
});



