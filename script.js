// One-time Cairo New Year for 2027. The explicit offset keeps the target stable.
const NEW_YEAR_ISO = "2027-01-01T00:00:00+02:00";
const targetTime = new Date(NEW_YEAR_ISO).getTime();

const countdownScreen = document.getElementById("countdown-screen");
const surpriseScreen = document.getElementById("surprise-screen");
const celebration = document.getElementById("celebration");

function createStars() {
  const stars = document.getElementById("stars");
  const count = window.innerWidth < 600 ? 28 : 52;
  for (let i = 0; i < count; i += 1) {
    const star = document.createElement("span");
    star.className = "star";
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.setProperty("--speed", `${2 + Math.random() * 4}s`);
    star.style.setProperty("--opacity", `${0.25 + Math.random() * 0.75}`);
    star.style.animationDelay = `${Math.random() * -4}s`;
    stars.appendChild(star);
  }
}

function pad(value) {
  return String(Math.max(0, value)).padStart(2, "0");
}

function updateCountdown() {
  const remaining = targetTime - Date.now();

  if (remaining <= 0) {
    revealSurprise();
    return;
  }

  document.getElementById("days").textContent = pad(Math.floor(remaining / 86400000));
  document.getElementById("hours").textContent = pad(Math.floor((remaining % 86400000) / 3600000));
  document.getElementById("minutes").textContent = pad(Math.floor((remaining % 3600000) / 60000));
  document.getElementById("seconds").textContent = pad(Math.floor((remaining % 60000) / 1000));
}

let surpriseShown = false;

function revealSurprise() {
  if (surpriseShown) return;
  surpriseShown = true;
  countdownScreen.classList.add("hidden");
  surpriseScreen.classList.remove("hidden");
  document.title = "Happy New Year 2027 • جنجونتي";

  const hasCelebrated = sessionStorage.getItem("gengonte-celebration-2027") === "done";
  if (!hasCelebrated) {
    sessionStorage.setItem("gengonte-celebration-2027", "done");
    launchCelebration();
  }
}

function launchCelebration() {
  const shapes = [
    "polygon(50% 0,61% 35%,100% 35%,68% 57%,79% 100%,50% 72%,21% 100%,32% 57%,0 35%,39% 35%)",
    "polygon(50% 88%,8% 50%,8% 25%,25% 8%,50% 25%,75% 8%,92% 25%,92% 50%)"
  ];
  const colors = ["#dcbf75", "#fff0b7", "#c96a88", "#7a1b39", "#f4a8bd"];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) return;

  const count = window.innerWidth < 600 ? 48 : 90;
  for (let i = 0; i < count; i += 1) {
    const particle = document.createElement("span");
    particle.className = "particle";
    const angle = Math.random() * Math.PI * 2;
    const distance = 180 + Math.random() * (window.innerWidth < 600 ? 260 : 520);
    particle.style.setProperty("--x", `${Math.cos(angle) * distance}px`);
    particle.style.setProperty("--y", `${Math.sin(angle) * distance + 90}px`);
    particle.style.setProperty("--rotate", `${Math.random() * 720 - 360}deg`);
    particle.style.setProperty("--size", `${5 + Math.random() * 10}px`);
    particle.style.setProperty("--color", colors[i % colors.length]);
    particle.style.setProperty("--shape", i % 3 === 0 ? shapes[1] : shapes[0]);
    particle.style.animationDelay = `${Math.random() * 0.18}s`;
    celebration.appendChild(particle);
  }

  window.setTimeout(() => celebration.replaceChildren(), 2600);
}

function setupEnvelope() {
  const envelope = document.getElementById("envelope");
  const letter = document.getElementById("letter");
  const hint = document.getElementById("open-hint");

  envelope.addEventListener("click", () => {
    if (envelope.classList.contains("open")) return;
    envelope.classList.add("open");
    hint.classList.add("hidden");
    window.setTimeout(() => letter.classList.remove("hidden"), 650);
  });
}

const memories = [
  ["يناير", "01"],
  ["فبراير", "02"],
  ["مارس", "03"],
  ["أبريل", "04"],
  ["مايو", "05"],
  ["يونيو", "06"],
  ["يوليو", "07"],
  ["أغسطس", "08"],
  ["سبتمبر", "09"],
  ["أكتوبر", "10"],
  ["نوفمبر", "11"],
  ["ديسمبر", "12"]
];

function createMemoryCards() {
  const grid = document.getElementById("memory-grid");
  memories.forEach(([month, number], index) => {
    const card = document.createElement("article");
    card.className = "memory-card";
    card.style.setProperty("--delay", `${index * 55}ms`);
    let media = '<span aria-hidden="true">✦</span>';
    if (index === 0) {
      media = '<img src="assets/memory-01.webp" alt="ذكرى شهر يناير">';
    } else if (index === 1) {
      media = '<img src="assets/memory-02.png" alt="ذكرى شهر فبراير">';
    } else if (index === 2) {
      media = '<video src="assets/memory-video.mp4" muted autoplay loop playsinline aria-label="ذكرى شهر مارس"></video>';
    }
    card.innerHTML = `
      <div class="memory-photo" style="--placeholder: linear-gradient(135deg, #4f1026, #c79565)">
        ${media}
      </div>
      <h3>${month}</h3>
    `;
    grid.appendChild(card);
  });
}

function setupAnswers() {
  const response = document.getElementById("answer-response");
  document.querySelectorAll(".answer").forEach((button) => {
    button.addEventListener("click", () => {
      const isYes = button.dataset.answer === "yes";
      response.textContent = isYes
        ? "وأنا كمان… دي أحلى سنة وهفضل أختارك فيها كل يوم. ❤️"
        : "فكري براحتك… بس أنا هنا مستني إجابتك بابتسامة. 😂";
      response.classList.remove("show");
      void response.offsetWidth;
      response.classList.add("show");

      if (isYes) launchCelebration();
    });
  });
}

createStars();
createMemoryCards();
setupEnvelope();
setupAnswers();
updateCountdown();
const countdownTimer = window.setInterval(updateCountdown, 1000);

if (Date.now() >= targetTime) {
  window.clearInterval(countdownTimer);
}
