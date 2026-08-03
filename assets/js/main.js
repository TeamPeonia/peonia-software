(function () {
  var config = window.PEONIA_CONFIG || {};
  var data = window.PEONIA_DATA || {};
  var header = document.querySelector("[data-site-header]");
  var navToggle = document.querySelector("[data-nav-toggle]");
  var primaryNav = document.querySelector("[data-primary-nav]");

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function cleanPhone(value) {
    return String(value || "").replace(/\D/g, "");
  }

  function contactHref() {
    var whatsapp = cleanPhone(config.contact && config.contact.whatsapp);
    var email = config.contact && config.contact.email;
    var text = "Olá, Peonia. Quero conversar sobre um projeto digital.";

    if (whatsapp) {
      return "https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(text);
    }

    if (email) {
      return "mailto:" + email + "?subject=" + encodeURIComponent("Contato pelo site Peonia");
    }

    return "contato.html";
  }

  function setupHeader() {
    if (!header) return;

    function syncHeader() {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    }

    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });
  }

  function closeMenu() {
    if (!navToggle || !primaryNav) return;
    navToggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
    document.body.classList.remove("nav-open");
    if (header) header.classList.remove("is-open");
  }

  function setupNavigation() {
    if (!navToggle || !primaryNav) return;

    navToggle.addEventListener("click", function () {
      var expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      primaryNav.classList.toggle("is-open", !expanded);
      document.body.classList.toggle("nav-open", !expanded);
      if (header) header.classList.toggle("is-open", !expanded);
    });

    primaryNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
        closeMenu();
        navToggle.focus();
      }
    });
  }

  function setupContactLinks() {
    var links = document.querySelectorAll("[data-contact-link]");
    var href = contactHref();

    links.forEach(function (link) {
      if (config.visibility && config.visibility.contact === false) {
        link.hidden = true;
        return;
      }
      link.setAttribute("href", href);
    });
  }

  function setupReveal() {
    var items = document.querySelectorAll("[data-reveal]");

    if (!("IntersectionObserver" in window)) {
      items.forEach(function (item) {
        item.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 }
    );

    items.forEach(function (item) {
      observer.observe(item);
    });
  }

  function featuresList(items, dark) {
    return (
      '<ul class="feature-list' +
      (dark ? "" : " feature-list-light") +
      '">' +
      (items || [])
        .map(function (item) {
          return "<li>" + escapeHtml(item) + "</li>";
        })
        .join("") +
      "</ul>"
    );
  }

  function renderServicePillars(target) {
    target.innerHTML = (data.servicePillars || [])
      .map(function (item) {
        return (
          '<article class="pillar-card" data-reveal>' +
          '<span class="icon-badge" aria-hidden="true"></span>' +
          "<h3>" +
          escapeHtml(item.title) +
          "</h3><p>" +
          escapeHtml(item.text) +
          "</p></article>"
        );
      })
      .join("");
  }

  function renderRoutineFlow(target) {
    target.innerHTML = (data.routineFlow || [])
      .map(function (item, index) {
        return (
          '<div class="routine-step" data-reveal><span aria-hidden="true">' +
          (index + 1) +
          "</span><strong>" +
          escapeHtml(item) +
          "</strong></div>"
        );
      })
      .join("");
  }

  function renderServicesPreview(target) {
    target.innerHTML = (data.services || [])
      .map(function (service) {
        return (
          '<article class="service-card" data-reveal id="preview-' +
          escapeHtml(service.id) +
          '"><h3>' +
          escapeHtml(service.title) +
          "</h3><p>" +
          escapeHtml(service.description) +
          "</p>" +
          featuresList(service.items, true) +
          "</article>"
        );
      })
      .join("");
  }

  function renderServiceDetails(target) {
    target.innerHTML = (data.services || [])
      .map(function (service) {
        return (
          '<article class="service-long-card" id="' +
          escapeHtml(service.id) +
          '" data-reveal><header><div><p class="eyebrow">Serviço</p><h2>' +
          escapeHtml(service.title) +
          "</h2><p>" +
          escapeHtml(service.description) +
          '</p></div><div class="card-meta"><span class="tag">' +
          escapeHtml(service.examples[0]) +
          '</span><span class="tag">' +
          escapeHtml(service.examples[1]) +
          '</span></div></header><div class="service-columns"><div><h3>O que é</h3><p>' +
          escapeHtml(service.what) +
          "</p></div><div><h3>Para que serve</h3><p>" +
          escapeHtml(service.purpose) +
          "</p></div><div><h3>Como ajuda</h3><p>" +
          escapeHtml(service.benefit) +
          "</p></div></div><div class=\"service-columns\"><div><h3>Exemplos de uso</h3><ul>" +
          (service.examples || []).map(function (item) { return "<li>" + escapeHtml(item) + "</li>"; }).join("") +
          "</ul></div><div><h3>Recursos possíveis</h3><ul>" +
          (service.items || []).slice(0, 3).map(function (item) { return "<li>" + escapeHtml(item) + "</li>"; }).join("") +
          "</ul></div><div><h3>Complementos</h3><ul>" +
          (service.items || []).slice(3).map(function (item) { return "<li>" + escapeHtml(item) + "</li>"; }).join("") +
          "</ul></div></div></article>"
        );
      })
      .join("");
  }

  function exampleCard(example) {
    var demoUrl = config.links && config.links[example.demoLinkKey];
    return (
      '<article class="example-card" data-reveal>' +
      '<img src="' +
      escapeHtml(example.image) +
      '" alt="Mockup visual do template ' +
      escapeHtml(example.title) +
      '" loading="lazy" width="960" height="600">' +
      '<div class="example-card-body"><div class="card-meta"><span class="tag">' +
      escapeHtml(example.type) +
      "</span></div><h3>" +
      escapeHtml(example.title) +
      "</h3><p>" +
      escapeHtml(example.description) +
      "</p>" +
      featuresList(example.features, false) +
      '<div class="card-actions">' +
      (demoUrl
        ? '<a class="mini-link" href="' + escapeHtml(demoUrl) + '">Ver demonstração</a>'
        : '<span class="mini-link" aria-disabled="true">Demonstração configurável</span>') +
      "</div></div></article>"
    );
  }

  function renderExamples(target) {
    if (config.visibility && config.visibility.examples === false) {
      target.closest("section").hidden = true;
      return;
    }
    target.innerHTML = (data.examples || []).map(exampleCard).join("");
  }

  function renderExamplesPage(target) {
    if (config.visibility && config.visibility.examples === false) {
      target.closest("section").hidden = true;
      return;
    }
    target.innerHTML =
      (data.examples || []).map(exampleCard).join("") +
      '<article class="placeholder-card" data-reveal><p class="eyebrow">Em aberto</p><h3>Espaço para futuros templates</h3><p>Novas demonstrações podem ser adicionadas em <strong>assets/js/data.js</strong>, sempre identificadas como conceituais ou demonstrativas.</p></article>';
  }

  function productCard(product) {
    var productUrl = config.links && config.links[product.linkKey];
    return (
      '<article class="product-card" data-reveal>' +
      '<img src="' +
      escapeHtml(product.image) +
      '" alt="Mockup conceitual do produto ' +
      escapeHtml(product.title) +
      '" loading="lazy" width="960" height="600">' +
      '<div class="product-card-body"><div class="card-meta"><span class="tag">' +
      escapeHtml(product.status) +
      "</span></div><h3>" +
      escapeHtml(product.title) +
      "</h3><p>" +
      escapeHtml(product.description) +
      '</p><div class="card-actions">' +
      (productUrl
        ? '<a class="mini-link" href="' + escapeHtml(productUrl) + '">Abrir produto</a>'
        : '<span class="mini-link" aria-disabled="true">Link ainda não configurado</span>') +
      "</div></div></article>"
    );
  }

  function renderProducts(target) {
    if (config.visibility && config.visibility.products === false) {
      target.closest("section").hidden = true;
      return;
    }
    target.innerHTML = (data.products || []).map(productCard).join("");
  }

  function renderProcess(target) {
    target.innerHTML = (data.processSteps || [])
      .map(function (step) {
        return (
          '<article class="process-card" data-reveal><h3>' +
          escapeHtml(step.title) +
          "</h3><p>" +
          escapeHtml(step.text) +
          "</p></article>"
        );
      })
      .join("");
  }

  function renderFaq(target) {
    target.innerHTML = (data.faqs || [])
      .map(function (item) {
        return (
          '<article class="faq-card" data-reveal><h3>' +
          escapeHtml(item.question) +
          "</h3><p>" +
          escapeHtml(item.answer) +
          "</p></article>"
        );
      })
      .join("");
  }

  function renderContactOptions(target) {
    var contact = config.contact || {};
    var options = [];

    if (contact.whatsapp) {
      options.push('<a href="' + contactHref() + '">WhatsApp configurado</a>');
    }
    if (contact.email) {
      options.push('<a href="mailto:' + escapeHtml(contact.email) + '">' + escapeHtml(contact.email) + "</a>");
    }
    if (contact.instagram) {
      options.push('<a href="' + escapeHtml(contact.instagram) + '">Instagram</a>');
    }
    if (contact.linkedin) {
      options.push('<a href="' + escapeHtml(contact.linkedin) + '">LinkedIn</a>');
    }

    if (!options.length) {
      options.push("<span>Contatos diretos ainda não configurados em <strong>assets/js/config.js</strong>.</span>");
    }

    target.innerHTML = options.join("");
  }

  function renderAll() {
    document.querySelectorAll("[data-render]").forEach(function (target) {
      var name = target.getAttribute("data-render");

      if (name === "servicePillars") renderServicePillars(target);
      if (name === "routineFlow") renderRoutineFlow(target);
      if (name === "servicesPreview") renderServicesPreview(target);
      if (name === "serviceDetails") renderServiceDetails(target);
      if (name === "examplesPreview" || name === "examplesGrid") renderExamples(target);
      if (name === "examplesPage") renderExamplesPage(target);
      if (name === "productsPreview" || name === "productsGrid") renderProducts(target);
      if (name === "processSteps") renderProcess(target);
      if (name === "faq") renderFaq(target);
      if (name === "contactOptions") renderContactOptions(target);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    setupHeader();
    setupNavigation();
    setupContactLinks();
    renderAll();
    setupReveal();
  });
})();
