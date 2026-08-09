const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    const data = new FormData(contactForm);
    const company = String(data.get("empresa") || "").trim() || "Não informado";
    const message = [
      "Olá, Peônia! Quero conversar sobre um projeto.",
      "",
      `Nome: ${data.get("nome")}`,
      `Empresa: ${company}`,
      `E-mail: ${data.get("email")}`,
      `WhatsApp: ${data.get("whatsapp")}`,
      `Tipo de projeto: ${data.get("tipo")}`,
      `Mensagem: ${data.get("mensagem")}`
    ].join("\n");

    const destination = `https://wa.me/${window.PEONIA_CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;
    window.location.href = destination;
  });
}
