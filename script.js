const tabs = [...document.querySelectorAll(".tab")];
const cards = [...document.querySelectorAll(".card")];
const carousel = document.querySelector("#carousel");
const sectionTitle = document.querySelector("#section-title");
const toast = document.querySelector("#toast");

const categoryNames = {
  "for-you": "Recomendados para você",
  movies: "Filmes em destaque",
  series: "Séries para maratonar",
  live: "Ao vivo agora"
};

let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");

    const category = tab.dataset.category;
    sectionTitle.textContent = categoryNames[category];

    cards.forEach((card) => {
      const visible = category === "for-you" || card.dataset.category === category;
      card.hidden = !visible;
    });

    carousel.scrollTo({ left: 0, behavior: "smooth" });
  });
});

document.querySelector("#prev").addEventListener("click", () => {
  carousel.scrollBy({ left: -carousel.clientWidth * 0.7, behavior: "smooth" });
});

document.querySelector("#next").addEventListener("click", () => {
  carousel.scrollBy({ left: carousel.clientWidth * 0.7, behavior: "smooth" });
});

document.querySelector("#play-button").addEventListener("click", () => {
  showToast("Reproduzindo Horizonte");
});

document.querySelector("#info-button").addEventListener("click", () => {
  showToast("Detalhes de Horizonte");
});

document.querySelector(".profile").addEventListener("click", () => {
  showToast("Perfil selecionado: João");
});

document.querySelectorAll(".quick-item").forEach((item) => {
  item.addEventListener("click", () => showToast(item.dataset.app));
});

cards.forEach((card) => {
  card.addEventListener("click", () => {
    showToast(card.querySelector("h3").textContent);
  });
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      showToast("Modo offline indisponível");
    });
  });
}

let installPrompt = null;
const installButton = document.querySelector("#install-button");

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
  installButton.hidden = false;
});

installButton.addEventListener("click", async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  installButton.hidden = true;
});

window.addEventListener("appinstalled", () => {
  showToast("Minha TV instalada");
});
