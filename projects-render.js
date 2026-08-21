(function renderProjectGrids() {
  const projects = window.PEONIA_PROJECTS || [];
  const projectTypes = window.PEONIA_PROJECT_TYPES || {};

  function appendTextElement(parent, tagName, text, className) {
    const element = document.createElement(tagName);
    if (className) element.className = className;
    element.textContent = text;
    parent.appendChild(element);
    return element;
  }

  function createProjectCard(project, index, layout) {
    const article = document.createElement("article");
    article.className = "project-card project-card--screenshot reveal";
    if (layout === "featured" && index === 0) article.classList.add("project-card--featured");
    if (index % 3 === 1) article.classList.add("reveal--delay-1");
    if (index % 3 === 2) article.classList.add("reveal--delay-2");

    article.dataset.projectSlug = project.slug;
    article.dataset.futureUrl = project.futureUrl || "";

    const preview = document.createElement(project.url ? "a" : "div");
    preview.className = "project-preview project-preview--screenshot";
    if (project.url) {
      preview.href = project.url;
      preview.setAttribute("aria-label", `Abrir projeto: ${project.title}`);
    }

    if (project.image) {
      const image = document.createElement("img");
      image.src = project.image;
      image.alt = project.imageAlt || `Captura de tela do projeto ${project.title}`;
      image.loading = index === 0 ? "eager" : "lazy";
      image.decoding = "async";
      image.width = 1600;
      image.height = 1000;
      preview.appendChild(image);
    } else {
      const placeholder = document.createElement("div");
      placeholder.className = "project-placeholder";
      placeholder.setAttribute("role", "img");
      placeholder.setAttribute("aria-label", `Screenshot de ${project.title} ainda em preparação`);
      const symbol = document.createElement("img");
      symbol.src = "assets/peonia-symbol-indigo.png";
      symbol.alt = "";
      symbol.width = 72;
      symbol.height = 72;
      placeholder.appendChild(symbol);
      appendTextElement(placeholder, "span", "Screenshot em preparação");
      preview.appendChild(placeholder);
    }

    const typeLabel = appendTextElement(preview, "span", projectTypes[project.type] || project.type, "project-preview__label");
    typeLabel.setAttribute("aria-hidden", "true");
    article.appendChild(preview);

    const content = document.createElement("div");
    content.className = "project-content";
    const tags = document.createElement("div");
    tags.className = "project-tags";
    project.tags.forEach(tag => appendTextElement(tags, "span", tag));
    content.appendChild(tags);
    appendTextElement(content, "h3", project.title);
    appendTextElement(content, "p", project.description);

    if (project.url) {
      const link = document.createElement("a");
      link.href = project.url;
      link.setAttribute("aria-label", `Ver projeto: ${project.title}`);
      appendTextElement(link, "span", "Ver projeto");
      appendTextElement(link, "i", "↗");
      content.appendChild(link);
    } else {
      const status = document.createElement("span");
      status.className = "project-status";
      appendTextElement(status, "span", project.status || "Em preparação");
      appendTextElement(status, "i", "—");
      content.appendChild(status);
    }
    article.appendChild(content);
    return article;
  }

  document.querySelectorAll("[data-project-grid]").forEach(grid => {
    const limit = Number.parseInt(grid.dataset.limit || "", 10);
    const layout = grid.dataset.layout || "catalog";
    const visibleProjects = Number.isFinite(limit) ? projects.filter(project => project.featured).slice(0, limit) : projects;
    visibleProjects.forEach((project, index) => grid.appendChild(createProjectCard(project, index, layout)));
  });
})();
