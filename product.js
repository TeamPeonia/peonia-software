const products = {
  transcreveai: {
    name: "TranscreveAI",
    description: "Transcrição e tradução de voz com uma experiência simples, clara e responsiva."
  },
  respondeai: {
    name: "RespondeAI",
    description: "Respostas assistidas e organização de atendimento para tornar conversas mais ágeis."
  },
  dizai: {
    name: "DizAI",
    description: "Ferramentas de comunicação acessível pensadas para pessoas e organizações.",
    privacy: "dizai/privacidade.html"
  },
  "peonia-crm": {
    name: "Peônia CRM",
    description: "Relacionamento, atendimento e automação em uma plataforma integrada."
  }
};

const productKey = new URLSearchParams(window.location.search).get("produto");
const product = products[productKey] || {
  name: "Produto Peônia",
  description: "Estamos construindo uma nova solução digital da Peônia."
};

document.querySelector("[data-product-name]").textContent = product.name;
document.querySelector("[data-product-description]").textContent = product.description;
document.title = `${product.name} — Em andamento | Peônia`;

if (product.privacy) {
  const privacyLink = document.querySelector("[data-product-privacy]");
  privacyLink.href = product.privacy;
  privacyLink.firstElementChild.textContent = `Política de privacidade do ${product.name}`;
  privacyLink.hidden = false;
}
