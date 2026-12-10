const toolToggle = document.getElementById("toolToggle");
const toolPanel = document.getElementById("toolPanel");
const scanLine = document.getElementById("scanLine");
const celebrationLayer = document.getElementById("celebrationLayer");
const toolMessage = document.getElementById("toolMessage");
const CLUB_URL = "https://www.chess.com/club/celhrox-satran"; // Kendi kulüp linkinle değiştir

function showToolMessage(text) {
  toolMessage.textContent = text;
  toolMessage.classList.add("visible");
  setTimeout(() => toolMessage.classList.remove("visible"), 2200);
}

toolToggle.addEventListener("click", () => {
  const opening = toolPanel.hidden;
  toolPanel.hidden = !opening;
  toolToggle.setAttribute("aria-expanded", String(opening));
});

document.querySelectorAll("[data-tool]").forEach(btn => {
  btn.addEventListener("click", async () => {
    const tool = btn.dataset.tool;
    if (tool === "background") {
      document.body.classList.toggle("background-masked");
      showToolMessage(document.body.classList.contains("background-masked") ? "Arka plan sadeleştirildi" : "Arka plan geri getirildi");
    } else if (tool === "copy") {
      try {
        await navigator.clipboard.writeText(CLUB_URL);
        showToolMessage("Kulüp linki kopyalandı!");
      } catch {
        showToolMessage("Kopyalama engellendi.");
      }
    } else if (tool === "scan") {
      scanLine.classList.remove("active");
      void scanLine.offsetWidth;
      scanLine.classList.add("active");
      showToolMessage("Tarama başlatıldı");
      setTimeout(() => scanLine.classList.remove("active"), 1650);
    } else if (tool === "up") {
      window.scrollBy({ top: -400, behavior: "smooth" });
    } else if (tool === "down") {
      window.scrollBy({ top: 400, behavior: "smooth" });
    } else if (tool === "celebrate") {
      const colors = ["#d4a359", "#f0c97d", "#f3e5cf", "#8b5a2b", "#ffffff"];
      for (let i = 0; i < 65; i++) {
        const piece = document.createElement("span");
        piece.className = "confetti-piece";
        piece.style.left = `${Math.random() * 100}%`;
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        piece.style.setProperty("--fall-time", `${2.2 + Math.random() * 2}s`);
        piece.style.setProperty("--drift", `${-100 + Math.random() * 200}px`);
        celebrationLayer.appendChild(piece);
        piece.addEventListener("animationend", () => piece.remove());
      }
      showToolMessage("Kutlama başladı!");
    }
  });
});