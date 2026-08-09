window.PEONIA_CONFIG = Object.freeze({
  email: "peoniasoftware@gmail.com",
  instagram: "https://www.instagram.com/peoniasoftwares",
  whatsapp: "558694225073"
});

document.querySelectorAll("[data-contact-email]").forEach((link) => {
  link.href = `mailto:${window.PEONIA_CONFIG.email}`;
  link.textContent = window.PEONIA_CONFIG.email;
});

document.querySelectorAll("[data-instagram]").forEach((link) => {
  link.href = window.PEONIA_CONFIG.instagram;
});
