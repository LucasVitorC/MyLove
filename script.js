// --- Botão envelope (abrir/fechar carta) ---
const toggleBtn = document.getElementById("toggleLetter");
const letter = document.getElementById("letter");

toggleBtn.addEventListener("click", () => {
    letter.classList.toggle("show");

    // troca o ícone do botão
    if (letter.classList.contains("show")) {
        toggleBtn.textContent = "💌";  // envelope aberto
    } else {
        toggleBtn.textContent = "✉️";  // envelope fechado
    }
});

// --- Alternância de tema ---
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const body = document.body;

themeToggle.addEventListener("click", () => {
    const isLight = body.classList.toggle("light");

    // garante que sempre haja uma classe válida
    if (isLight) {
        body.classList.remove("dark");
        themeIcon.textContent = "☀️";
    } else {
        body.classList.add("dark");
        themeIcon.textContent = "🌙";
    }
});

function spawnParticle(isDay) {
    const p = document.createElement("div");
    p.classList.add("particle");

    p.textContent = isDay ? "❤️" : "✦";

    const size = Math.random() * 20 + 10;
    p.style.fontSize = `${size}px`;

    p.style.left = Math.random() * 100 + "vw";
    p.style.bottom = "-20px";

    document.getElementById("particles").appendChild(p);

    setTimeout(() => p.remove(), 4000);
}

setInterval(() => {
    const isDay = document.body.classList.contains("light");
    spawnParticle(isDay);
}, 500);