const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const container = document.getElementById("main-container");
const message = document.getElementById("message");

let scale = 1;
let attempts = 0;
let messageIndex = 0;

const messages = [
  "Hmm, tem certeza? 🤔",
  "Pensa melhor...",
  "Quase clicando no certo!",
  "Vai lá, você consegue 💕",
];

function moveButton() {
  attempts++;

  // Na primeira vez, captura posição real e vira absolute
  if (attempts === 1) {
    const containerRect = container.getBoundingClientRect();
    const noBtnRect = noBtn.getBoundingClientRect();
    const initialLeft = noBtnRect.left - containerRect.left;
    const initialTop = noBtnRect.top - containerRect.top;

    noBtn.style.position = "absolute";
    noBtn.style.left = initialLeft + "px";
    noBtn.style.top = initialTop + "px";
  }

  const noBtnWidth = noBtn.offsetWidth;
  const noBtnHeight = noBtn.offsetHeight;

  const maxX = container.clientWidth - noBtnWidth - 16;
  const maxY = container.clientHeight - noBtnHeight - 16;

  const randomX = 16 + Math.random() * maxX;
  const randomY = 16 + Math.random() * maxY;

  noBtn.style.left = randomX + "px";
  noBtn.style.top = randomY + "px";

  // Crescimento progressivo do Yes
  if (attempts === 1) scale += 0.5;
  else if (attempts === 2) scale += 0.8;
  else if (attempts === 3) scale += 1;
  else if (attempts === 4) scale += 1.5;
  else scale += 3;

  yesBtn.style.transform = `scale(${scale})`;

  message.textContent = messages[messageIndex];
  messageIndex = (messageIndex + 1) % messages.length;
}

// Só no click, não no mouseover
noBtn.addEventListener("click", moveButton);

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