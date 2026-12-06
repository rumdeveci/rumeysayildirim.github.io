"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Menüyü kapat" : "Menüyü aç");
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Menüyü aç");
    });
  });
}

const filterButtons = [...document.querySelectorAll("[data-filter]")];
const articleCards = [...document.querySelectorAll(".article-card")];
const searchInput = document.querySelector("#article-search");
const emptyState = document.querySelector("#empty-state");
let activeFilter = "all";

function updateArticles() {
  const query = (searchInput?.value || "").trim().toLocaleLowerCase("tr-TR");
  let visibleCount = 0;

  articleCards.forEach((card) => {
    const categoryMatches = activeFilter === "all" || card.dataset.category === activeFilter;
    const searchableText = `${card.dataset.search || ""} ${card.textContent || ""}`.toLocaleLowerCase("tr-TR");
    const searchMatches = !query || searchableText.includes(query);
    const visible = categoryMatches && searchMatches;
    card.hidden = !visible;
    if (visible) visibleCount += 1;
  });

  if (emptyState) emptyState.hidden = visibleCount !== 0;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter || "all";
    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("selected", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    updateArticles();
  });
});

searchInput?.addEventListener("input", updateArticles);

const currentYear = document.querySelector("#current-year");
if (currentYear) currentYear.textContent = String(new Date().getFullYear());

const contactForm = document.querySelector("#contact-form");
const contactStatus = document.querySelector("#contact-status");
const toast = document.querySelector("#site-toast");
let toastTimer;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 4200);
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    // The first version is intentionally front-end only. Do not imply that a message was sent.
    const message = "İletişim formu henüz sunucuya bağlanmadı. Mesajınız gönderilmedi; formu gerçek gönderim için sonraki aşamada güvenli altyapıya bağlayacağız.";
    if (contactStatus) contactStatus.textContent = message;
    showToast("Demo: Mesaj gönderilmedi; sunucu bağlantısı henüz kurulmadı.");
  });
}
