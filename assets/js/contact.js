(function () {
  function cleanPhone(value) {
    return String(value || "").replace(/\D/g, "");
  }

  function setInvalid(field, invalid) {
    field.setAttribute("aria-invalid", String(invalid));
  }

  function isEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function buildMessage(form) {
    var data = new FormData(form);
    return [
      "Olá, Peonia. Quero conversar sobre um projeto.",
      "",
      "Nome: " + (data.get("nome") || ""),
      "Empresa: " + (data.get("empresa") || "Não informado"),
      "E-mail: " + (data.get("email") || ""),
      "WhatsApp: " + (data.get("whatsapp") || "Não informado"),
      "Tipo de projeto: " + (data.get("tipo") || ""),
      "",
      "Mensagem:",
      data.get("mensagem") || ""
    ].join("\n");
  }

  document.addEventListener("DOMContentLoaded", function () {
    var form = document.querySelector("[data-contact-form]");
    var status = document.querySelector("[data-form-status]");

    if (!form || !status) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var required = Array.from(form.querySelectorAll("[required]"));
      var hasError = false;

      status.className = "form-status";
      status.textContent = "";

      required.forEach(function (field) {
        var invalid = !String(field.value || "").trim();
        if (field.type === "email" && field.value && !isEmail(field.value)) {
          invalid = true;
        }
        setInvalid(field, invalid);
        hasError = hasError || invalid;
      });

      if (hasError) {
        status.classList.add("is-error");
        status.textContent = "Revise os campos obrigatórios antes de continuar.";
        return;
      }

      var config = window.PEONIA_CONFIG || {};
      var contact = config.contact || {};
      var message = buildMessage(form);
      var whatsapp = cleanPhone(contact.whatsapp);

      if (whatsapp) {
        status.classList.add("is-success");
        status.textContent = "Abrindo WhatsApp para concluir o contato.";
        window.location.href = "https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(message);
        return;
      }

      if (contact.email) {
        status.classList.add("is-success");
        status.textContent = "Abrindo e-mail para concluir o contato.";
        window.location.href =
          "mailto:" +
          contact.email +
          "?subject=" +
          encodeURIComponent("Contato pelo site Peonia") +
          "&body=" +
          encodeURIComponent(message);
        return;
      }

      status.classList.add("is-error");
      status.textContent =
        "Contato direto ainda não configurado. Preencha WhatsApp ou e-mail em assets/js/config.js para ativar o direcionamento.";
    });
  });
})();
