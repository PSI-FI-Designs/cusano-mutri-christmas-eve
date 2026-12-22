/**
 * Shared interactive pedigree tree & detail panel controller.
 */
export function initFamilyTree(config) {
  const tabsEl = document.getElementById("branch-tabs");
  const treeTitleEl = document.getElementById("tree-branch-title");
  const treeCanvasEl = document.getElementById("tree-canvas");
  const detailEl = document.getElementById("detail-window");
  const historyEl = document.getElementById("history-section");

  const urlBranch = new URLSearchParams(window.location.search).get("branch");
  let activeBranchKey = urlBranch && config.branches[urlBranch] ? urlBranch : config.defaultBranch;
  let selectedId = null;

  function getBranch() {
    return config.branches[activeBranchKey];
  }

  function renderTabs() {
    tabsEl.innerHTML = "";
    Object.entries(config.branches).forEach(([key, branch]) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.role = "tab";
      btn.id = "tab-" + key;
      btn.setAttribute("aria-selected", key === activeBranchKey ? "true" : "false");
      btn.textContent = branch.tabLabel;
      btn.addEventListener("click", () => {
        if (key === activeBranchKey) return;
        activeBranchKey = key;
        selectedId = branch.defaultSelectedId;
        renderAll();
      });
      tabsEl.appendChild(btn);
    });
  }

  function createPersonCard(person, isRoot) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "p-card" + (isRoot ? " is-root" : "") + (person.id === selectedId ? " is-selected" : "");
    btn.dataset.personId = person.id;
    btn.setAttribute("aria-pressed", person.id === selectedId ? "true" : "false");

    const top = document.createElement("div");
    top.className = "p-card-top";

    const gen = document.createElement("span");
    gen.className = "p-gen";
    gen.textContent = person.generationLabel;
    top.appendChild(gen);

    const badges = document.createElement("span");
    badges.className = "p-badges";
    if (person.military) {
      const mil = document.createElement("span");
      mil.className = "p-mil";
      mil.title = "Military service";
      mil.textContent = "★";
      badges.appendChild(mil);
    }
    if (!person.living) {
      const dot = document.createElement("span");
      dot.className = "dot " + (person.confidence === "verified" ? "dot-verified" : "dot-published");
      dot.title = person.confidence === "verified" ? "Verified record" : "Published / cemetery record";
      badges.appendChild(dot);
    }
    top.appendChild(badges);
    btn.appendChild(top);

    const name = document.createElement("div");
    name.className = "p-name";
    name.textContent = person.shortName || person.name;
    btn.appendChild(name);

    if (person.living) {
      if (person.livingNote) {
        const note = document.createElement("div");
        note.className = "p-place";
        note.textContent = person.livingNote;
        btn.appendChild(note);
      }
    } else {
      if (person.years) {
        const meta = document.createElement("div");
        meta.className = "p-meta";
        meta.textContent = person.years;
        btn.appendChild(meta);
      }
      if (person.shortPlace) {
        const place = document.createElement("div");
        place.className = "p-place";
        place.textContent = person.shortPlace;
        btn.appendChild(place);
      }
    }

    btn.addEventListener("click", () => {
      selectedId = person.id;
      updateSelectionUI();
      renderDetail();
    });

    return btn;
  }

  function buildBranchNode(personId, peopleMap, isRoot = false) {
    const person = peopleMap[personId];
    if (!person) return null;

    const parentIds = [person.fatherId, person.motherId].filter((id) => id && peopleMap[id]);
    const wrapper = document.createElement("div");
    wrapper.className = "pedigree-branch" + (parentIds.length ? " has-parents" : "");

    const nodeCol = document.createElement("div");
    nodeCol.className = "pedigree-node-col";
    nodeCol.appendChild(createPersonCard(person, isRoot));
    wrapper.appendChild(nodeCol);

    if (parentIds.length) {
      const parentsCol = document.createElement("div");
      parentsCol.className = "pedigree-parents";
      parentIds.forEach((pid) => {
        const row = document.createElement("div");
        row.className = "pedigree-parent-row";
        const sub = buildBranchNode(pid, peopleMap, false);
        if (sub) row.appendChild(sub);
        parentsCol.appendChild(row);
      });
      wrapper.appendChild(parentsCol);
    }

    return wrapper;
  }

  function updateSelectionUI() {
    treeCanvasEl.querySelectorAll(".p-card").forEach((el) => {
      const isSel = el.dataset.personId === selectedId;
      el.classList.toggle("is-selected", isSel);
      el.setAttribute("aria-pressed", isSel ? "true" : "false");
    });
  }

  function renderTree() {
    const branch = getBranch();
    treeTitleEl.textContent = branch.treeTitle;
    treeCanvasEl.innerHTML = "";
    const rootWrap = document.createElement("div");
    rootWrap.className = "pedigree-root";
    const built = buildBranchNode(branch.rootId, branch.people, true);
    if (built) rootWrap.appendChild(built);
    treeCanvasEl.appendChild(rootWrap);
  }

  function selectPersonById(id) {
    const branch = getBranch();
    if (!branch.people[id]) return;
    selectedId = id;
    updateSelectionUI();
    renderDetail();
    const card = treeCanvasEl.querySelector('[data-person-id="' + id + '"]');
    if (card) {
      card.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }

  function renderDetail() {
    const branch = getBranch();
    const person = branch.people[selectedId] || branch.people[branch.defaultSelectedId];
    if (!person) return;

    const badgesHtml = [];
    if (person.living) {
      badgesHtml.push('<span class="badge badge-living">Living family · Names only</span>');
    } else if (person.confidence === "verified") {
      badgesHtml.push('<span class="badge badge-verified">Verified record</span>');
    } else {
      badgesHtml.push('<span class="badge badge-published">Published / cemetery record</span>');
    }
    if (person.military) {
      badgesHtml.push('<span class="badge badge-military">★ ' + escapeHtml(person.militaryBadge || "Military service") + "</span>");
    }

    const facts = [];
    if (!person.living) {
      if (person.birth) facts.push({ k: "Born", v: person.birth });
      if (person.death) facts.push({ k: "Died", v: person.death });
      if (person.burial) facts.push({ k: "Burial", v: person.burial });
      if (person.marriage) facts.push({ k: "Marriage", v: person.marriage });
      if (person.occupation) facts.push({ k: "Occupation", v: person.occupation });
    }

    const relButtons = [];
    if (person.spouseId && branch.people[person.spouseId]) {
      relButtons.push({ label: "Spouse: " + branch.people[person.spouseId].name, id: person.spouseId });
    }
    if (person.fatherId && branch.people[person.fatherId]) {
      relButtons.push({ label: "Father: " + branch.people[person.fatherId].name, id: person.fatherId });
    }
    if (person.motherId && branch.people[person.motherId]) {
      relButtons.push({ label: "Mother: " + branch.people[person.motherId].name, id: person.motherId });
    }
    // Find child in this branch
    Object.values(branch.people).forEach((cand) => {
      if (cand.fatherId === person.id || cand.motherId === person.id) {
        relButtons.push({ label: "Child: " + cand.name, id: cand.id });
      }
    });

    const bioParas = (person.bio || []).map((p) => "<p>" + escapeHtml(p) + "</p>").join("");

    const calloutHtml = person.highlight
      ? '<div class="detail-callout"><p class="detail-callout-label">' +
        escapeHtml(person.highlight.label) +
        "</p><p>" +
        escapeHtml(person.highlight.text) +
        "</p>" +
        (person.highlight.link
          ? '<a class="detail-link-btn" href="' +
            escapeHtml(person.highlight.link.href) +
            '">' +
            escapeHtml(person.highlight.link.label) +
            "</a>"
          : "") +
        "</div>"
      : "";

    const factsHtml = facts.length
      ? '<div class="fact-box"><h3>Key details</h3><ul class="fact-list">' +
        facts
          .map(
            (f) =>
              '<li><span class="fact-k">' +
              escapeHtml(f.k) +
              '</span><span class="fact-v">' +
              escapeHtml(f.v) +
              "</span></li>"
          )
          .join("") +
        "</ul></div>"
      : "";

    const relHtml = relButtons.length
      ? '<div class="fact-box"><h3>Family connections</h3><div class="rel-links">' +
        relButtons
          .map(
            (r) =>
              '<button type="button" class="rel-btn" data-jump-id="' +
              escapeHtml(r.id) +
              '">' +
              escapeHtml(r.label) +
              "</button>"
          )
          .join("") +
        "</div></div>"
      : "";

    const sourcesHtml =
      person.sources && person.sources.length
        ? '<div class="sources-box"><p class="sources-label">Sources &amp; records</p><ul class="sources-list">' +
          person.sources.map((s) => "<li>" + escapeHtml(s) + "</li>").join("") +
          "</ul></div>"
        : "";

    detailEl.innerHTML =
      '<div class="detail-card">' +
      '<div class="detail-header">' +
      "<div>" +
      '<p class="detail-eyebrow">' +
      escapeHtml(person.relationLabel || person.generationLabel) +
      "</p>" +
      '<h2 class="detail-name">' +
      escapeHtml(person.name) +
      "</h2>" +
      (!person.living && person.datesLine
        ? '<p class="detail-dates">' + escapeHtml(person.datesLine) + "</p>"
        : "") +
      "</div>" +
      '<div class="badge-row">' +
      badgesHtml.join("") +
      "</div>" +
      "</div>" +
      '<div class="detail-grid">' +
      '<div class="detail-bio">' +
      bioParas +
      calloutHtml +
      "</div>" +
      '<div class="detail-side">' +
      factsHtml +
      relHtml +
      "</div>" +
      "</div>" +
      sourcesHtml +
      "</div>";

    detailEl.querySelectorAll("[data-jump-id]").forEach((btn) => {
      btn.addEventListener("click", () => selectPersonById(btn.dataset.jumpId));
    });
  }

  const CONFIDENCE = {
    verified: { label: "Verified record", cls: "hist-badge-verified" },
    county: { label: "County history", cls: "hist-badge-county" },
    published: { label: "Published history", cls: "hist-badge-county" },
    tradition: { label: "Family tradition", cls: "hist-badge-tradition" }
  };

  function inspectPerson(id) {
    const branch = getBranch();
    if (!branch.people[id]) return;
    selectedId = id;
    updateSelectionUI();
    renderDetail();
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    detailEl.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    const card = treeCanvasEl.querySelector('[data-person-id="' + id + '"]');
    if (card && card.parentElement) {
      // Bring the selected card into the horizontally scrolling tree without moving the page.
      const scroller = card.closest(".tree-scroll");
      if (scroller) {
        const c = card.getBoundingClientRect();
        const s = scroller.getBoundingClientRect();
        scroller.scrollLeft += c.left - s.left - (s.width - c.width) / 2;
      }
    }
  }

  function renderHistory() {
    if (!historyEl) return;
    const branch = getBranch();
    const items = (branch.historyHighlights || []).filter((h) => branch.people[h.personId]);
    if (!items.length) {
      historyEl.innerHTML = "";
      historyEl.hidden = true;
      return;
    }
    historyEl.hidden = false;
    const cards = items
      .map((h) => {
        const conf = CONFIDENCE[h.confidence] || CONFIDENCE.published;
        const person = branch.people[h.personId];
        return (
          '<article class="hist-card hist-' +
          escapeHtml(h.confidence || "published") +
          '">' +
          '<div class="hist-top">' +
          '<span class="hist-era">' +
          escapeHtml(h.era) +
          "</span>" +
          '<span class="hist-badge ' +
          conf.cls +
          '">' +
          escapeHtml(conf.label) +
          "</span>" +
          "</div>" +
          '<h3 class="hist-title">' +
          escapeHtml(h.title) +
          "</h3>" +
          '<p class="hist-text">' +
          escapeHtml(h.text) +
          "</p>" +
          '<div class="hist-actions">' +
          '<button type="button" class="hist-inspect" data-inspect-id="' +
          escapeHtml(h.personId) +
          '" aria-label="Inspect ' +
          escapeHtml(person.name) +
          ' on the tree">' +
          "<span>" +
          escapeHtml(h.personLabel || person.shortName || person.name) +
          '</span><span class="hist-arrow" aria-hidden="true">↑</span>' +
          "</button>" +
          (h.link
            ? '<a class="hist-link" href="' + escapeHtml(h.link.href) + '">' + escapeHtml(h.link.label) + "</a>"
            : "") +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    historyEl.innerHTML =
      '<div class="history-frame">' +
      '<div class="history-head">' +
      '<p class="history-eyebrow">' +
      escapeHtml(branch.tabLabel) +
      "</p>" +
      '<h2 class="history-title" id="history-heading">Significant Connections to History</h2>' +
      '<p class="history-sub">Moments where this branch of the family touches larger history. Each card notes whether it rests on a verified family record, a published county or historical source, or family tradition.</p>' +
      "</div>" +
      '<div class="history-grid">' +
      cards +
      "</div>" +
      "</div>";

    historyEl.querySelectorAll("[data-inspect-id]").forEach((btn) => {
      btn.addEventListener("click", () => inspectPerson(btn.dataset.inspectId));
    });
  }

  function renderAll() {
    renderTabs();
    renderTree();
    renderDetail();
    renderHistory();
  }

  selectedId = getBranch().defaultSelectedId;
  renderAll();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
