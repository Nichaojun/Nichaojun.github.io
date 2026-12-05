(() => {
  const acceptedIds = new Set([
    "gigaworld-policy", "swiftvla", "recondreamer-rl", "wonderturbo",
    "recondreamer", "drivedreamer4d", "recondreamer-plus", "humandreamer",
    "fa-yolo", "mimicdreamer", "nativemem", "ap-reflexion", "hgdaac",
    "reconphys", "drivegen3d"
  ]);
  const firstAuthorIds = new Set([
    "gigaworld-policy", "swiftvla", "recondreamer-rl", "wonderturbo",
    "recondreamer", "wonderfree", "fa-yolo", "intelligent-chess",
    "wonderturbo-plus-plus"
  ]);
  const papers = (Array.isArray(window.PAPERS) ? [...window.PAPERS] : []).sort((left, right) => {
    const accepted = Number(acceptedIds.has(right.id)) - Number(acceptedIds.has(left.id));
    if (accepted) return accepted;
    const firstAuthor = Number(firstAuthorIds.has(right.id)) - Number(firstAuthorIds.has(left.id));
    return firstAuthor || Number(right.year) - Number(left.year);
  });
  const grid = document.querySelector("#project-grid");
  const dialog = document.querySelector("#project-dialog");
  const dialogContent = document.querySelector("#dialog-content");
  const closeButton = document.querySelector(".dialog-close");
  const filterButtons = [...document.querySelectorAll(".filter-button")];

  const escapeHtml = (value = "") =>
    String(value).replace(/[&<>'"]/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;"
    })[char]);

  const coverFrames = {
    "rewinddiff": "rgba(88, 139, 167, .5)",
    "bridgetac": "rgba(196, 146, 95, .5)",
    "from-data-to-policy": "rgba(99, 142, 118, .5)",
    "speedwam": "rgba(60, 136, 129, .5)",
    "gigaworld-policy-06": "rgba(188, 148, 204, .5)",
    "drivedreamer-rsi": "rgba(70, 130, 200, .5)",
    "recondreamer-sharp": "rgba(70, 185, 147, .5)",
    "gigaworld-policy-05": "rgba(200, 130, 50, .5)",
    "nativemem": "rgba(70, 185, 147, .5)",
    "halo-wa": "rgba(244, 102, 26, .5)",
    "gigaworld-1": "rgba(80, 170, 210, .5)",
    "interactive-video-world-modeling": "rgba(200, 130, 50, .5)",
    "vag": "rgba(42, 59, 213, .5)",
    "viva": "rgba(188, 148, 204, .5)",
    "reconphys": "rgba(186, 112, 69, .5)",
    "ap-reflexion": "rgba(131, 73, 182, .5)",
    "hgdaac": "rgba(193, 75, 62, .5)",
    "mimicdreamer": "rgba(60, 160, 110, .5)",
    "drivegen3d": "rgba(70, 130, 200, .5)",
    "emma": "rgba(233, 114, 103, .5)",
    "embodiedreamer": "rgba(127, 162, 32, .5)",
    "humandreamer-x": "rgba(190, 65, 146, .5)",
    "gigabrain-05m": "rgba(214, 153, 92, .5)",
    "gigabrain-0": "rgba(188, 148, 204, .5)",
    "gigaworld-0": "rgba(233, 114, 103, .5)",
    "gigaworld-policy": "rgba(200, 130, 50, .5)",
    "swiftvla": "rgba(80, 170, 210, .5)",
    "recondreamer-rl": "rgba(60, 136, 129, .5)",
    "wonderturbo": "rgba(127, 162, 32, .5)",
    "recondreamer": "rgba(70, 130, 200, .5)",
    "drivedreamer4d": "rgba(244, 102, 26, .5)",
    "recondreamer-plus": "rgba(70, 185, 147, .5)",
    "humandreamer": "rgba(186, 112, 69, .5)",
    "wonderfree": "rgba(60, 160, 110, .5)",
    "fa-yolo": "rgba(80, 170, 210, .5)",
    "intelligent-chess": "rgba(60, 160, 110, .5)",
    "wonderturbo-plus-plus": "rgba(131, 73, 182, .5)"
  };
  const coverFrame = (id) => coverFrames[id] || "rgba(184, 198, 224, .35)";

  const categoryLabels = {
    "world-models": "World models",
    "autonomous-driving": "Driving",
    "3d-reconstruction": "3D reconstruction",
    robotics: "Robotics / VLA",
    "reinforcement-learning": "Reinforcement learning",
    "computer-vision": "Computer vision",
    nlp: "NLP"
  };

  function paperCard(paper, index) {
    const tags = paper.tags
      .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
      .join("");
    return `
      <article class="project-card" tabindex="0" role="button" data-paper="${escapeHtml(paper.id)}" style="--accent: ${coverFrame(paper.id)};" aria-label="Open ${escapeHtml(paper.title)} details">
        <div class="card-rail">
          <span class="card-index">${String(index + 1).padStart(2, "0")}</span>
          <span class="card-venue">${escapeHtml(paper.venue)} · ${escapeHtml(paper.year)}</span>
          <span class="card-state"><i aria-hidden="true"></i>${paper.categories.length} areas</span>
        </div>
        <div class="card-image">
          <img src="${escapeHtml(paper.cover)}" data-fallback="${escapeHtml(paper.reference || "")}" alt="Cover for ${escapeHtml(paper.title)}" loading="lazy" decoding="async" />
        </div>
        <div class="card-body">
          <div class="card-tags">${tags}</div>
          <h3>${escapeHtml(paper.title)} <span class="card-arrow" aria-hidden="true">↗</span></h3>
          <p class="card-subtitle">${escapeHtml(paper.blurb)}</p>
        </div>
      </article>`;
  }

  function render(filter = "all") {
    const visible = filter === "all" ? papers : papers.filter((paper) => paper.categories.includes(filter));
    grid.innerHTML = visible.map(paperCard).join("");
    grid.querySelectorAll("img[data-fallback]").forEach((image) => {
      image.addEventListener("error", () => {
        if (image.dataset.fallback && image.src !== new URL(image.dataset.fallback, window.location.href).href) {
          image.src = image.dataset.fallback;
        }
      }, { once: true });
    });
  }

  function updateCounts() {
    document.querySelectorAll('[data-count="all"]').forEach((element) => {
      element.textContent = papers.length;
    });
    Object.keys(categoryLabels).forEach((category) => {
      const count = papers.filter((paper) => paper.categories.includes(category)).length;
      document.querySelectorAll(`[data-count="${category}"]`).forEach((element) => {
        element.textContent = count;
      });
    });
  }

  function openPaper(id) {
    const paper = papers.find((item) => item.id === id);
    if (!paper) return;
    const links = paper.links.length
      ? paper.links.map(([label, href]) => `<a class="pill${label === "Project" ? " pill-primary" : ""}" href="${escapeHtml(href)}" target="_blank" rel="noreferrer">${escapeHtml(label)} <span aria-hidden="true">↗</span></a>`).join("")
      : `<span class="pill">Public links pending</span>`;
    dialogContent.innerHTML = `
      <div class="dialog-inner" style="--accent: ${coverFrame(paper.id)};">
        <div class="dialog-media">
          <div class="dialog-cover-frame">
            <img class="dialog-cover" src="${escapeHtml(paper.cover)}" alt="Cover for ${escapeHtml(paper.title)}" />
          </div>
        </div>
        <div class="dialog-copy">
          <p class="dialog-kicker">${escapeHtml(paper.venue)} · ${escapeHtml(paper.year)}</p>
          <h2 id="dialog-title">${escapeHtml(paper.title)}</h2>
          <p>${escapeHtml(paper.blurb)}</p>
          <p class="dialog-authors">${escapeHtml(paper.authors)}</p>
          <div class="dialog-links">${links}</div>
        </div>
      </div>`;
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  }

  grid.addEventListener("click", (event) => {
    const card = event.target.closest("[data-paper]");
    if (card) openPaper(card.dataset.paper);
  });
  grid.addEventListener("keydown", (event) => {
    const card = event.target.closest("[data-paper]");
    if (card && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      openPaper(card.dataset.paper);
    }
  });

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      render(button.dataset.filter);
    });
  });
  updateCounts();

  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  const yearElement = document.querySelector("#year");
  if (yearElement) yearElement.textContent = new Date().getFullYear();
  render();
})();
