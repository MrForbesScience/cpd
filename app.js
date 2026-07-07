const pillars = Object.values(strategyData.pillars);
const grid = document.querySelector("#pillars");
const searchHub = document.querySelector("#search-hub");
const progressDashboard = document.querySelector("#progress-dashboard");
const pinnedHome = document.querySelector("#pinned-subcategories");
const updatesHome = document.querySelector("#new-updates");
const content = document.querySelector("#content");
const evidenceKey = "mrForbesEvidencePosts";
const cpdKey = "mrForbesCpdCourses";
const pinnedSubcategoriesKey = "mrForbesPinnedSubcategories";
const subcategoryResourcesKey = "mrForbesSubcategoryResources";
const triedStrategiesKey = "mrForbesTriedStrategies";
const ragRatingsKey = "mrForbesSubcategoryRagRatings";
const cloudSyncSettingsKey = "mrForbesCloudSyncSettings";
const cloudSyncFilename = "mr-forbes-evidence-sync.json";

const colourMap = {
  "qe-foundations": "var(--green)",
  assessment: "var(--purple)",
  "expert-instruction": "var(--blue)",
  "adaptive-teaching": "var(--rose)",
  feedback: "var(--amber)",
  "new-updates": "var(--brick)",
  "cpd-links": "var(--teal)",
  "mr-forbes-evidence": "var(--slate)"
};

grid.innerHTML = pillars.map((pillar) => `
  <a class="pillar-card" style="background:${colourMap[pillar.id]}" href="#${pillar.id}">
    <strong>${pillar.title}</strong>
    <span>${pillar.short}</span>
  </a>
`).join("");
setupMenu();
setupQuickAdd();
renderSearchHub();
renderProgressDashboard();
renderPinnedSubcategories();

function linkList(reading) {
  return reading.map((item) => `<a href="${item.url}" target="_blank" rel="noopener">${item.label}</a>`).join(" | ");
}

function setupMenu() {
  const toggle = document.querySelector("#menu-toggle");
  const menu = document.querySelector("#main-menu");
  if (!toggle || !menu) return;

  function setMenuOpen(open) {
    menu.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close main menu" : "Open main menu");
  }

  toggle.addEventListener("click", () => {
    setMenuOpen(!menu.classList.contains("open"));
  });

  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenuOpen(false);
  });

  document.addEventListener("click", (event) => {
    if (!menu.classList.contains("open")) return;
    if (event.target.closest(".menu-wrap")) return;
    setMenuOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenuOpen(false);
  });
}

function setupQuickAdd() {
  document.body.insertAdjacentHTML("beforeend", quickAddMarkup());
  document.querySelectorAll("[data-quick-open]").forEach((button) => {
    button.addEventListener("click", () => openQuickAdd(button.dataset.quickOpen));
  });
  document.querySelectorAll("[data-quick-close]").forEach((button) => {
    button.addEventListener("click", closeQuickAdd);
  });
  document.querySelector("#quick-add-backdrop").addEventListener("click", (event) => {
    if (event.target.id === "quick-add-backdrop") closeQuickAdd();
  });
  document.querySelector("#quick-evidence-date").valueAsDate = new Date();
  document.querySelector("#quick-cpd-date").valueAsDate = new Date();
  document.querySelector("#quick-evidence-form").addEventListener("submit", handleQuickEvidenceSubmit);
  document.querySelector("#quick-cpd-form").addEventListener("submit", handleQuickCpdSubmit);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeQuickAdd();
  });
}

function quickAddMarkup() {
  return `
    <section class="quick-add-backdrop" id="quick-add-backdrop" aria-hidden="true">
      <div class="quick-add-modal" role="dialog" aria-modal="true" aria-labelledby="quick-add-title">
        <div class="quick-add-head">
          <div>
            <p class="eyebrow">Quick add</p>
            <h2 id="quick-add-title">Capture it now</h2>
          </div>
          <button type="button" class="quick-close" data-quick-close aria-label="Close quick add">Close</button>
        </div>
        <form class="quick-form" id="quick-evidence-form" data-quick-panel="evidence">
          <h3>Quick evidence</h3>
          <label>
            <span>Date</span>
            <input type="date" id="quick-evidence-date" required>
          </label>
          <label>
            <span>Linked subcategory</span>
            <select id="quick-evidence-subcategory">
              <option value="">No linked subcategory</option>
              ${subcategoryOptions("")}
            </select>
          </label>
          <fieldset>
            <legend>Year groups</legend>
            <div class="pillar-checks quick-year-checks">
              ${[7, 8, 9, 10, 11].map((year) => `
                <label class="check-row">
                  <input type="checkbox" value="${year}">
                  <span>Year ${year}</span>
                </label>
              `).join("")}
            </div>
          </fieldset>
          <label>
            <span>Ability</span>
            <select id="quick-evidence-ability" required>
              <option value="">Select</option>
              ${["High", "Middle", "Low", "Mixed"].map((ability) => `<option value="${ability}">${ability}</option>`).join("")}
            </select>
          </label>
          <label>
            <span>Quick note</span>
            <textarea id="quick-evidence-comment" rows="4" placeholder="e.g. Used hinge questions after modelling ionic bonding"></textarea>
          </label>
          <label>
            <span>Photo/file, optional</span>
            <input type="file" id="quick-evidence-files" multiple>
          </label>
          <div class="evidence-actions">
            <button type="submit" class="primary-action">Save quick evidence</button>
            <button type="button" class="secondary-action" data-quick-close>Cancel</button>
          </div>
        </form>
        <form class="quick-form" id="quick-cpd-form" data-quick-panel="cpd">
          <h3>Quick CPD</h3>
          <label>
            <span>Date</span>
            <input type="date" id="quick-cpd-date" required>
          </label>
          <label>
            <span>Course / idea title</span>
            <input type="text" id="quick-cpd-title" required placeholder="e.g. Hinge questions shared in department briefing">
          </label>
          <label>
            <span>Organisation / source</span>
            <input type="text" id="quick-cpd-provider" placeholder="Meeting, STEM Learning, EEF, colleague...">
          </label>
          <label>
            <span>Link or reference, optional</span>
            <input type="text" id="quick-cpd-link" placeholder="URL, book, colleague, meeting note">
          </label>
          <label>
            <span>Quick note</span>
            <textarea id="quick-cpd-comment" rows="4" placeholder="What you heard and how you might use it"></textarea>
          </label>
          <div class="evidence-actions">
            <button type="submit" class="primary-action">Save quick CPD</button>
            <button type="button" class="secondary-action" data-quick-close>Cancel</button>
          </div>
        </form>
      </div>
    </section>
  `;
}

function openQuickAdd(type) {
  const backdrop = document.querySelector("#quick-add-backdrop");
  if (!backdrop) return;
  backdrop.classList.add("open");
  backdrop.setAttribute("aria-hidden", "false");
  document.querySelectorAll("[data-quick-panel]").forEach((panel) => {
    panel.hidden = panel.dataset.quickPanel !== type;
  });
  const firstInput = type === "cpd" ? document.querySelector("#quick-cpd-title") : document.querySelector("#quick-evidence-subcategory");
  firstInput?.focus();
}

function closeQuickAdd() {
  const backdrop = document.querySelector("#quick-add-backdrop");
  if (!backdrop) return;
  backdrop.classList.remove("open");
  backdrop.setAttribute("aria-hidden", "true");
}

function slugify(value) {
  return String(value)
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function allSubcategories() {
  return pillars.flatMap((pillar) => (pillar.subcategories || []).map((sub) => ({
    ...sub,
    id: `${pillar.id}-${slugify(sub.title)}`,
    pillarId: pillar.id,
    pillarTitle: pillar.title
  })));
}

function teachingPillars() {
  return pillars.filter((pillar) => Array.isArray(pillar.subcategories));
}

function findSubcategory(id) {
  return allSubcategories().find((sub) => sub.id === id);
}

function strategyTiming(sub) {
  const title = sub.title.toLowerCase();
  if (title.includes("planning") || title.includes("curriculum") || title.includes("seating")) {
    return { duration: "15-30 min setup", setting: "Planning" };
  }
  if (title.includes("routine") || title.includes("feedback") || title.includes("question") || title.includes("retrieval")) {
    return { duration: "3-8 min", setting: "Classroom" };
  }
  if (title.includes("assessment") || title.includes("adaptive")) {
    return { duration: "5-15 min", setting: "Classroom + planning" };
  }
  return { duration: "5-10 min", setting: "Classroom" };
}

function subcategoryOptions(selectedId = "") {
  return allSubcategories().map((sub) => `
    <option value="${sub.id}"${sub.id === selectedId ? " selected" : ""}>${sub.pillarTitle} - ${sub.title}</option>
  `).join("");
}

function ragLabel(value) {
  if (value === "red") return "Red - priority support";
  if (value === "amber") return "Amber - developing";
  if (value === "green") return "Green - confident";
  return "Not rated";
}

function ragShortLabel(value) {
  if (value === "red") return "Red";
  if (value === "amber") return "Amber";
  if (value === "green") return "Green";
  return "Not rated";
}

function ragSortValue(value) {
  if (value === "red") return 0;
  if (value === "amber") return 1;
  if (value === "green") return 2;
  return 3;
}

function updatesMarkup(pillar) {
  const activeWeek = pillar.weeks[0];
  return `
      <section class="section-head">
        <p class="eyebrow">Updated weekly</p>
        <h2 id="updates-title">${pillar.title}</h2>
        <p>${pillar.intro}</p>
      </section>
      <section class="update-priority-panel" id="update-priority-panel">
        ${updatePriorityMarkup()}
      </section>
      <div class="week-tools" aria-label="Update history">
        <div>
          <strong>Showing:</strong>
          <span id="active-week-label">${activeWeek.label}</span>
        </div>
        <div class="week-buttons">
          ${pillar.weeks.map((week, index) => `
            <button type="button" class="week-button${index === 0 ? " active" : ""}" data-week-index="${index}">
              ${index === 0 ? "Latest" : week.shortLabel}
            </button>
          `).join("")}
        </div>
      </div>
      <section class="updates-list" id="weekly-updates-list">
        ${weeklyUpdatesList(activeWeek)}
      </section>
    `;
}

function weeklyUpdatesList(week) {
  return prioritiseWeeklyUpdates(week.updates).map(({ update, match }) => `
          <article class="update-card">
            <div class="tag-row">
              <span class="tag">${update.type}</span>
              ${match ? `<span class="rag-badge ${match.rag}">${ragShortLabel(match.rag)} match</span>` : ""}
            </div>
            <h3>${update.title}</h3>
            <p class="why">${update.why}</p>
            ${match ? `<p><strong>Priority link:</strong> ${match.pillarTitle} - ${match.title}</p>` : ""}
            ${update.focus ? `<p><strong>Focus:</strong> ${update.focus}</p>` : ""}
            <p><strong>Science department use:</strong> ${update.departmentUse}</p>
            <a href="${update.url}" target="_blank" rel="noopener">Open update</a>
          </article>
        `).join("");
}

function updatePriorityMarkup() {
  const priorities = ragPrioritySubcategories();
  if (!priorities.length) {
    return `
      <h3>Your RAG priorities</h3>
      <p>Rate subcategories Red, Amber or Green. Weekly update cards will then be checked against red areas first, followed by amber and green.</p>
    `;
  }
  return `
    <h3>Your RAG priorities</h3>
    <p>Weekly updates are matched against these areas in this order.</p>
    <ol>
      ${priorities.slice(0, 8).map((sub) => `
        <li><span class="rag-badge ${sub.rag}">${ragShortLabel(sub.rag)}</span> ${sub.pillarTitle} - ${sub.title}</li>
      `).join("")}
    </ol>
  `;
}

function prioritiseWeeklyUpdates(updates) {
  return updates
    .map((update, index) => {
      const match = updatePriorityMatch(update);
      return {
        update,
        match,
        index,
        score: match ? ragSortValue(match.rag) : 9
      };
    })
    .sort((a, b) => a.score - b.score || a.index - b.index);
}

function updatePriorityMatch(update) {
  const haystack = [update.type, update.title, update.why, update.departmentUse, update.focus, update.url].join(" ").toLowerCase();
  return ragPrioritySubcategories().find((sub) => {
    const keywords = subcategoryKeywords(sub);
    return keywords.some((keyword) => haystack.includes(keyword));
  }) || null;
}

function subcategoryKeywords(sub) {
  const stopwords = new Set([
    "science", "teaching", "teacher", "teachers", "pupil", "pupils", "student", "students",
    "lesson", "lessons", "learning", "quality", "classroom", "strategy", "strategies",
    "knowledge", "support", "using", "through", "across", "clear", "focused", "practice"
  ]);
  return [...new Set([
    sub.title,
    sub.pillarTitle,
    ...sub.title.split(/\s+/),
    ...(sub.tricks || []).flatMap((trick) => trick.split(/\s+/))
  ]
    .map((term) => term.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim())
    .filter((term) => term.length > 4 && !stopwords.has(term)))];
}

function refreshWeeklyUpdates() {
  const priorityPanel = document.querySelector("#update-priority-panel");
  if (priorityPanel) priorityPanel.innerHTML = updatePriorityMarkup();
  const weekIndex = Number(document.querySelector(".week-button.active")?.dataset.weekIndex || 0);
  const week = strategyData.pillars["new-updates"].weeks[weekIndex];
  const list = document.querySelector("#weekly-updates-list");
  if (week && list) list.innerHTML = weeklyUpdatesList(week);
}

function renderSearchHub() {
  if (!searchHub) return;
  searchHub.innerHTML = `
    <section class="search-panel">
      <label for="site-search">
        <span class="eyebrow">Search</span>
        <strong id="search-title">Find strategies, CPD and resources</strong>
      </label>
      <input type="search" id="site-search" placeholder="Try retrieval, SEND, feedback, Rosenshine, seating, challenge...">
      <section class="search-results" id="search-results" aria-live="polite"></section>
    </section>
  `;
  const input = document.querySelector("#site-search");
  input.addEventListener("input", () => renderSearchResults(input.value));
  renderSearchResults("");
}

function renderSearchResults(query) {
  const container = document.querySelector("#search-results");
  if (!container) return;
  const results = searchItems(query);
  if (!query.trim()) {
    container.innerHTML = `<p class="search-empty">Search across the built-in strategies, CPD links, your saved resources, and the tried-and-worked strategy bank.</p>`;
    return;
  }
  if (!results.length) {
    container.innerHTML = `<p class="search-empty">No matches yet. Try a broader keyword or add it to your resource or strategy bank.</p>`;
    return;
  }
  container.innerHTML = results.slice(0, 12).map((item) => `
    <article class="search-result">
      <span class="tag">${escapeHtml(item.type)}</span>
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.summary)}</p>
      ${item.meta ? `<p class="result-meta">${escapeHtml(item.meta)}</p>` : ""}
      ${item.href ? `<a href="${escapeHtml(item.href)}" ${item.openNew ? `target="_blank" rel="noopener"` : ""} ${item.subcategoryId ? `data-open-sub="${escapeHtml(item.subcategoryId)}"` : ""}>Open</a>` : ""}
    </article>
  `).join("");
  attachSubcategoryActions(container);
}

function searchItems(query) {
  const term = query.trim().toLowerCase();
  if (!term) return [];
  const builtInStrategies = allSubcategories().map((sub) => {
    const timing = strategyTiming(sub);
    const rag = ragRatingForSubcategory(sub.id);
    return {
      type: "Strategy",
      title: sub.title,
      summary: sub.why,
      meta: `${sub.pillarTitle} | ${timing.duration} | ${timing.setting} | ${ragLabel(rag)}`,
      href: `#${sub.pillarId}`,
      subcategoryId: sub.id,
      haystack: [sub.title, sub.why, sub.pillarTitle, timing.duration, timing.setting, ragLabel(rag), ...(sub.tricks || []), ...(sub.reading || []).map((item) => item.label)].join(" ")
    };
  });
  const curatedCpd = (strategyData.pillars["cpd-links"]?.links || []).map((link) => ({
    type: "CPD link",
    title: link.label,
    summary: link.note,
    meta: link.theme,
    href: link.url,
    openNew: true,
    haystack: [link.label, link.note, link.theme, link.url].join(" ")
  }));
  const savedResources = loadSubcategoryResources().map((resource) => ({
    type: resource.type || "Saved resource",
    title: resource.title || "Untitled resource",
    summary: resource.note || resource.url || "Saved against a subcategory.",
    meta: `${resource.subcategoryPillar || "-"} | ${resource.subcategoryTitle || "-"}`,
    href: /^https?:\/\//i.test(resource.url || "") ? resource.url : "#cpd-links",
    openNew: /^https?:\/\//i.test(resource.url || ""),
    haystack: [resource.title, resource.type, resource.note, resource.url, resource.subcategoryPillar, resource.subcategoryTitle].join(" ")
  }));
  const loggedCpd = loadCpdCourses().map((course) => ({
    type: "Logged CPD",
    title: course.title || "Untitled CPD",
    summary: course.comment || course.provider || "Logged on the Mr Forbes Evidence page.",
    meta: `${course.date || "No date"} | ${course.provider || "No provider"}`,
    href: "#mr-forbes-evidence",
    haystack: [course.title, course.provider, course.comment, ...(course.pillars || [])].join(" ")
  }));
  const tried = loadTriedStrategies().map((strategy) => ({
    type: "Tried strategy",
    title: strategy.title || "Untitled tried strategy",
    summary: strategy.impact || strategy.notes || "Added to the tried-and-worked bank.",
    meta: `${strategy.context || "-"} | ${strategy.duration || "-"}${strategy.subcategoryTitle ? ` | ${strategy.subcategoryTitle}` : ""}`,
    href: "#cpd-links",
    haystack: [strategy.title, strategy.impact, strategy.notes, strategy.context, strategy.duration, strategy.subcategoryTitle, strategy.subcategoryPillar].join(" ")
  }));
  return [...builtInStrategies, ...curatedCpd, ...savedResources, ...loggedCpd, ...tried]
    .filter((item) => item.haystack.toLowerCase().includes(term));
}

updatesHome.innerHTML = updatesMarkup(strategyData.pillars["new-updates"]);
updatesHome.addEventListener("click", (event) => {
  const button = event.target.closest(".week-button");
  if (!button) return;
  const week = strategyData.pillars["new-updates"].weeks[Number(button.dataset.weekIndex)];
  document.querySelector("#active-week-label").textContent = week.label;
  document.querySelector("#weekly-updates-list").innerHTML = weeklyUpdatesList(week);
  document.querySelectorAll(".week-button").forEach((item) => item.classList.remove("active"));
  button.classList.add("active");
});

function renderPillar(pillar) {
  if (pillar.id === "new-updates") return;
  if (pillar.id === "mr-forbes-evidence") {
    renderEvidencePage(pillar);
    return;
  }

  if (pillar.id === "cpd-links") {
    renderCpdLinksPage(pillar);
    return;
  }

  content.innerHTML = `
    <section class="section-head">
      <p class="eyebrow">Teaching pillar</p>
      <h2>${pillar.title}</h2>
      <p>${pillar.intro}</p>
    </section>
    <section class="subgrid">
      ${pillar.subcategories.map((sub) => `
        ${subcategoryCard({
          ...sub,
          id: `${pillar.id}-${slugify(sub.title)}`,
          pillarId: pillar.id,
          pillarTitle: pillar.title
        })}
      `).join("")}
    </section>
  `;
  attachSubcategoryActions();
  const pendingOpen = sessionStorage.getItem("pendingOpenSubcategory");
  if (pendingOpen) {
    sessionStorage.removeItem("pendingOpenSubcategory");
    const target = document.getElementById(pendingOpen);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function subcategoryCard(sub) {
  const pinned = isPinnedSubcategory(sub.id);
  const evidenceCount = evidenceCountForSubcategory(sub.id);
  const timing = strategyTiming(sub);
  const rag = ragRatingForSubcategory(sub.id);
  return `
        <article class="subcategory" id="${sub.id}">
          <div class="subcategory-head">
            <div class="tag-row">
              <span class="tag">${sub.pillarTitle}</span>
              <span class="count-badge">${evidenceCount} evidenced</span>
              <span class="time-badge">${timing.duration}</span>
              <span class="context-badge">${timing.setting}</span>
              <span class="rag-badge ${rag || "unset"}">${ragShortLabel(rag)}</span>
            </div>
            <button type="button" class="pin-button${pinned ? " active" : ""}" data-sub-id="${sub.id}" aria-pressed="${pinned}">
              ${pinned ? "Pinned" : "Pin"}
            </button>
          </div>
          <h3>${sub.title}</h3>
          <p class="why">${sub.why}</p>
          <ol class="tricks">
            ${sub.tricks.map((trick) => `<li>${trick}</li>`).join("")}
          </ol>
          <div class="reading">
            <strong>External reading</strong>
            ${linkList(sub.reading)}
          </div>
          <label class="rag-control">
            <span>Confidence</span>
            <select class="rag-select" data-sub-id="${sub.id}" aria-label="Confidence for ${sub.title}">
              <option value=""${rag === "" ? " selected" : ""}>Not rated</option>
              <option value="red"${rag === "red" ? " selected" : ""}>Red - priority support</option>
              <option value="amber"${rag === "amber" ? " selected" : ""}>Amber - developing</option>
              <option value="green"${rag === "green" ? " selected" : ""}>Green - confident</option>
            </select>
          </label>
          <div class="sub-actions">
            <button type="button" class="secondary-action evidence-subcategory" data-sub-id="${sub.id}">Evidence this</button>
            <button type="button" class="secondary-action resource-subcategory" data-sub-id="${sub.id}">Add CPD/resource</button>
          </div>
        </article>
  `;
}

const pillarNames = ["QE Foundations", "Assessment", "Expert Instruction", "Adaptive Teaching", "Feedback"];
let pastedEvidenceFiles = [];

function loadEvidencePosts() {
  try {
    return JSON.parse(localStorage.getItem(evidenceKey) || "[]");
  } catch {
    return [];
  }
}

function saveEvidencePosts(posts) {
  localStorage.setItem(evidenceKey, JSON.stringify(posts));
  refreshProgressViews();
}

function loadCpdCourses() {
  try {
    return JSON.parse(localStorage.getItem(cpdKey) || "[]");
  } catch {
    return [];
  }
}

function saveCpdCourses(courses) {
  localStorage.setItem(cpdKey, JSON.stringify(courses));
  refreshProgressViews();
  renderSearchResults(document.querySelector("#site-search")?.value || "");
}

function loadRagRatings() {
  try {
    return JSON.parse(localStorage.getItem(ragRatingsKey) || "{}");
  } catch {
    return {};
  }
}

function saveRagRatings(ratings) {
  localStorage.setItem(ragRatingsKey, JSON.stringify(ratings));
  refreshProgressViews();
  renderSearchResults(document.querySelector("#site-search")?.value || "");
  rerenderCurrentPillarIfNeeded();
  refreshWeeklyUpdates();
}

function ragRatingForSubcategory(id) {
  return loadRagRatings()[id] || "";
}

function updateRagRating(id, value) {
  const ratings = loadRagRatings();
  if (value) {
    ratings[id] = value;
  } else {
    delete ratings[id];
  }
  saveRagRatings(ratings);
}

function refreshProgressViews() {
  renderProgressDashboard();
  renderPinnedSubcategories();
}

function rerenderCurrentPillarIfNeeded() {
  const id = window.location.hash.replace("#", "");
  const pillar = strategyData.pillars[id];
  if (pillar?.subcategories) renderPillar(pillar);
}

function evidenceCountForSubcategory(id) {
  return loadEvidencePosts().filter((post) => post.subcategoryId === id).length;
}

function evidenceCountForPillar(pillarTitle) {
  return loadEvidencePosts().filter((post) => {
    if ((post.pillars || []).includes(pillarTitle)) return true;
    return post.subcategoryPillar === pillarTitle;
  }).length;
}

function renderProgressDashboard() {
  if (!progressDashboard) return;
  const posts = loadEvidencePosts();
  const courses = loadCpdCourses();
  const categories = teachingPillars();
  const subcategories = allSubcategories();
  const linkedEvidence = posts.filter((post) => post.subcategoryId).length;
  const ragCounts = ragSummaryCounts();
  const priorityFocus = ragPrioritySubcategories().slice(0, 6);
  progressDashboard.innerHTML = `
    <section class="section-head compact">
      <p class="eyebrow">Progress</p>
      <h2 id="progress-title">Your teaching evidence at a glance</h2>
    </section>
    <section class="progress-grid" aria-label="Progress totals">
      <article class="progress-stat">
        <strong>${posts.length}</strong>
        <span>Pieces of evidence</span>
      </article>
      <article class="progress-stat">
        <strong>${courses.length}</strong>
        <span>CPD courses logged</span>
      </article>
      <article class="progress-stat">
        <strong>${categories.length}</strong>
        <span>Teaching categories</span>
      </article>
      <article class="progress-stat">
        <strong>${subcategories.length}</strong>
        <span>Subcategories</span>
      </article>
      <article class="progress-stat">
        <strong>${linkedEvidence}</strong>
        <span>Evidence linked to subcategories</span>
      </article>
      <article class="progress-stat rag-red">
        <strong>${ragCounts.red}</strong>
        <span>Red priorities</span>
      </article>
      <article class="progress-stat rag-amber">
        <strong>${ragCounts.amber}</strong>
        <span>Amber priorities</span>
      </article>
      <article class="progress-stat rag-green">
        <strong>${ragCounts.green}</strong>
        <span>Green confidence areas</span>
      </article>
    </section>
    <section class="priority-focus" aria-label="Weekly update priority focus">
      <div>
        <h3>Weekly update priority focus</h3>
        <p>New update cards are matched against red areas first, then amber, then green.</p>
      </div>
      ${priorityFocus.length ? `<ol>
        ${priorityFocus.map((sub) => `
          <li><span class="rag-badge ${sub.rag}">${ragShortLabel(sub.rag)}</span> ${sub.pillarTitle} - ${sub.title}</li>
        `).join("")}
      </ol>` : `<p class="search-empty">Rate subcategories Red, Amber or Green to guide weekly update priorities.</p>`}
    </section>
    <section class="category-progress" aria-label="Evidence by teaching category">
      ${categories.map((pillar) => `
        <article class="category-progress-card">
          <div>
            <h3>${pillar.title}</h3>
            <p>${pillar.subcategories.length} subcategor${pillar.subcategories.length === 1 ? "y" : "ies"}</p>
          </div>
          <strong>${evidenceCountForPillar(pillar.title)}</strong>
        </article>
      `).join("")}
    </section>
  `;
}

function ragSummaryCounts() {
  const values = Object.values(loadRagRatings());
  return {
    red: values.filter((value) => value === "red").length,
    amber: values.filter((value) => value === "amber").length,
    green: values.filter((value) => value === "green").length
  };
}

function ragPrioritySubcategories() {
  const ratings = loadRagRatings();
  return allSubcategories()
    .map((sub) => ({ ...sub, rag: ratings[sub.id] || "" }))
    .filter((sub) => sub.rag)
    .sort((a, b) => ragSortValue(a.rag) - ragSortValue(b.rag) || a.pillarTitle.localeCompare(b.pillarTitle) || a.title.localeCompare(b.title));
}

function loadPinnedSubcategories() {
  try {
    return JSON.parse(localStorage.getItem(pinnedSubcategoriesKey) || "[]");
  } catch {
    return [];
  }
}

function savePinnedSubcategories(ids) {
  localStorage.setItem(pinnedSubcategoriesKey, JSON.stringify([...new Set(ids)]));
  renderPinnedSubcategories();
}

function isPinnedSubcategory(id) {
  return loadPinnedSubcategories().includes(id);
}

function loadSubcategoryResources() {
  try {
    return JSON.parse(localStorage.getItem(subcategoryResourcesKey) || "[]");
  } catch {
    return [];
  }
}

function saveSubcategoryResources(resources) {
  localStorage.setItem(subcategoryResourcesKey, JSON.stringify(resources));
  renderSearchResults(document.querySelector("#site-search")?.value || "");
}

function loadTriedStrategies() {
  try {
    return JSON.parse(localStorage.getItem(triedStrategiesKey) || "[]");
  } catch {
    return [];
  }
}

function saveTriedStrategies(strategies) {
  localStorage.setItem(triedStrategiesKey, JSON.stringify(strategies));
  renderSearchResults(document.querySelector("#site-search")?.value || "");
}

function renderPinnedSubcategories() {
  if (!pinnedHome) return;
  const pinned = loadPinnedSubcategories()
    .map(findSubcategory)
    .filter(Boolean);
  pinnedHome.innerHTML = `
    <section class="section-head compact">
      <p class="eyebrow">Working on</p>
      <h2 id="pinned-title">Pinned subcategories</h2>
      <p>${pinned.length ? "Your current focus areas are ready from the front page." : "Pin any subcategory from a pillar page to keep it here while you work on it."}</p>
    </section>
    ${pinned.length ? `<section class="pinned-list">
      ${pinned.map((sub) => `
        <article class="pinned-card">
          <div class="tag-row">
            <span class="tag">${sub.pillarTitle}</span>
            <span class="count-badge">${evidenceCountForSubcategory(sub.id)} evidenced</span>
            <span class="rag-badge ${ragRatingForSubcategory(sub.id) || "unset"}">${ragShortLabel(ragRatingForSubcategory(sub.id))}</span>
          </div>
          <h3>${sub.title}</h3>
          <p>${sub.why}</p>
          <div class="sub-actions">
            <a class="secondary-action" href="#${sub.pillarId}" data-open-sub="${sub.id}">Open</a>
            <button type="button" class="secondary-action evidence-subcategory" data-sub-id="${sub.id}">Evidence this</button>
            <button type="button" class="secondary-action resource-subcategory" data-sub-id="${sub.id}">Add CPD/resource</button>
            <button type="button" class="danger-action unpin-subcategory" data-sub-id="${sub.id}">Unpin</button>
          </div>
        </article>
      `).join("")}
    </section>` : ""}
  `;
  attachSubcategoryActions(pinnedHome);
}

function attachSubcategoryActions(scope = document) {
  scope.querySelectorAll(".pin-button").forEach((button) => {
    button.addEventListener("click", () => togglePinSubcategory(button.dataset.subId));
  });
  scope.querySelectorAll(".unpin-subcategory").forEach((button) => {
    button.addEventListener("click", () => togglePinSubcategory(button.dataset.subId, false));
  });
  scope.querySelectorAll(".evidence-subcategory").forEach((button) => {
    button.addEventListener("click", () => startEvidenceForSubcategory(button.dataset.subId));
  });
  scope.querySelectorAll(".resource-subcategory").forEach((button) => {
    button.addEventListener("click", () => startResourceForSubcategory(button.dataset.subId));
  });
  scope.querySelectorAll(".rag-select").forEach((select) => {
    select.addEventListener("change", () => updateRagRating(select.dataset.subId, select.value));
  });
  scope.querySelectorAll("[data-open-sub]").forEach((link) => {
    link.addEventListener("click", () => {
      sessionStorage.setItem("pendingOpenSubcategory", link.dataset.openSub);
      if (window.location.hash === link.getAttribute("href")) {
        const target = document.getElementById(link.dataset.openSub);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}

function togglePinSubcategory(id, forceState) {
  const current = loadPinnedSubcategories();
  const shouldPin = typeof forceState === "boolean" ? forceState : !current.includes(id);
  const next = shouldPin ? [...current, id] : current.filter((item) => item !== id);
  savePinnedSubcategories(next);
  document.querySelectorAll(`.pin-button[data-sub-id="${CSS.escape(id)}"]`).forEach((button) => {
    button.classList.toggle("active", shouldPin);
    button.setAttribute("aria-pressed", String(shouldPin));
    button.textContent = shouldPin ? "Pinned" : "Pin";
  });
}

function startEvidenceForSubcategory(id) {
  const sub = findSubcategory(id);
  if (!sub) return;
  sessionStorage.setItem("pendingEvidenceSubcategory", JSON.stringify({
    id: sub.id,
    title: sub.title,
    pillarId: sub.pillarId,
    pillarTitle: sub.pillarTitle
  }));
  if (window.location.hash === "#mr-forbes-evidence") {
    renderEvidencePage(strategyData.pillars["mr-forbes-evidence"]);
    content.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  window.location.hash = "mr-forbes-evidence";
}

function startResourceForSubcategory(id) {
  const sub = findSubcategory(id);
  if (!sub) return;
  sessionStorage.setItem("pendingResourceSubcategory", sub.id);
  if (window.location.hash === "#cpd-links") {
    renderCpdLinksPage(strategyData.pillars["cpd-links"]);
    content.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  window.location.hash = "cpd-links";
}

function pendingEvidenceSubcategory() {
  const raw = sessionStorage.getItem("pendingEvidenceSubcategory");
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function renderCpdLinksPage(pillar) {
  const pendingResourceId = sessionStorage.getItem("pendingResourceSubcategory") || "";
  content.innerHTML = `
    <section class="section-head">
      <p class="eyebrow">Professional learning</p>
      <h2>${pillar.title}</h2>
      <p>${pillar.intro}</p>
    </section>
    <section class="cpd-list">
      ${pillar.links.map((link) => `
        <article class="cpd-link">
          <span class="tag">${link.theme}</span>
          <h3>${link.label}</h3>
          <p>${link.note}</p>
          <a href="${link.url}" target="_blank" rel="noopener">Open resource</a>
        </article>
      `).join("")}
    </section>
    <section class="resource-library">
      <section class="section-head compact">
        <p class="eyebrow">Personal library</p>
        <h2>Subcategory CPD and resources</h2>
        <p>Add CPD links, PDF links or uploads, books, YouTube links, research articles, and useful notes against the exact strategy they support.</p>
      </section>
      <form class="evidence-form resource-form" id="resource-form">
        <label>
          <span>Subcategory</span>
          <select id="resource-subcategory" required>
            <option value="">Select</option>
            ${subcategoryOptions(pendingResourceId)}
          </select>
        </label>
        <label>
          <span>Resource type</span>
          <select id="resource-type" required>
            ${["CPD link", "PDF", "Book", "YouTube", "Article / research", "Podcast", "Other"].map((type) => `<option value="${type}">${type}</option>`).join("")}
          </select>
        </label>
        <label>
          <span>Title</span>
          <input type="text" id="resource-title" required placeholder="Course, book, video or document title">
        </label>
        <label>
          <span>Link or reference</span>
          <input type="text" id="resource-url" placeholder="https://..., DOI, ISBN, shelf reference, or short citation">
        </label>
        <label class="wide-field">
          <span>Upload file, optional</span>
          <input type="file" id="resource-file">
        </label>
        <label class="wide-field">
          <span>Note</span>
          <textarea id="resource-note" rows="4" placeholder="Why this is useful, who it helps, or how you will use it"></textarea>
        </label>
        <div class="evidence-actions">
          <button type="submit" class="primary-action">Save resource</button>
        </div>
      </form>
      <section class="resource-list" id="resource-list" aria-live="polite"></section>
    </section>
    <section class="strategy-bank">
      <section class="section-head compact">
        <p class="eyebrow">Tried and works</p>
        <h2>Strategy bank</h2>
        <p>Log practical strategies that have worked well, with timing and whether they are classroom moves, planning tasks, or both.</p>
      </section>
      <form class="evidence-form strategy-form" id="strategy-form">
        <label>
          <span>Linked subcategory, optional</span>
          <select id="strategy-subcategory">
            <option value="">No linked subcategory</option>
            ${subcategoryOptions("")}
          </select>
        </label>
        <label>
          <span>Strategy title</span>
          <input type="text" id="strategy-title" required placeholder="e.g. Whiteboard hinge question before practical">
        </label>
        <label>
          <span>How long it takes</span>
          <input type="text" id="strategy-duration" required placeholder="e.g. 3 minutes, 10-15 minutes, one planning session">
        </label>
        <label>
          <span>When used</span>
          <select id="strategy-context" required>
            <option value="Classroom">Classroom</option>
            <option value="Planning">Planning</option>
            <option value="Classroom + planning">Classroom + planning</option>
            <option value="Department CPD">Department CPD</option>
          </select>
        </label>
        <label class="wide-field">
          <span>What worked / impact</span>
          <textarea id="strategy-impact" rows="4" required placeholder="What improved for pupils, behaviour, challenge, SEND, assessment, or science learning?"></textarea>
        </label>
        <label class="wide-field">
          <span>Notes for next time</span>
          <textarea id="strategy-notes" rows="3" placeholder="Adaptations, pitfalls, class context, or follow-up"></textarea>
        </label>
        <div class="evidence-actions">
          <button type="submit" class="primary-action">Save tried strategy</button>
        </div>
      </form>
      <section class="strategy-list" id="strategy-list" aria-live="polite"></section>
    </section>
  `;
  document.querySelector("#resource-form").addEventListener("submit", handleResourceSubmit);
  document.querySelector("#strategy-form").addEventListener("submit", handleTriedStrategySubmit);
  renderSubcategoryResources();
  renderTriedStrategies();
  if (pendingResourceId) {
    sessionStorage.removeItem("pendingResourceSubcategory");
    document.querySelector("#resource-form").scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function renderEvidencePage(pillar) {
  const linkedSubcategory = pendingEvidenceSubcategory();
  content.innerHTML = `
    <section class="section-head">
      <p class="eyebrow">Evidence log</p>
      <h2>${pillar.title}</h2>
      <p>${pillar.intro}</p>
    </section>
    <section class="evidence-shell">
      <form class="evidence-form" id="evidence-form">
        <label>
          <span>Linked subcategory</span>
          <select id="evidence-subcategory">
            <option value="">No linked subcategory</option>
            ${subcategoryOptions(linkedSubcategory?.id || "")}
          </select>
        </label>
        <label>
          <span>Date</span>
          <input type="date" id="evidence-date" required>
        </label>
        <fieldset>
          <legend>Year groups</legend>
          <div class="pillar-checks year-checks">
            ${[7, 8, 9, 10, 11].map((year) => `
              <label class="check-row">
                <input type="checkbox" value="${year}">
                <span>Year ${year}</span>
              </label>
            `).join("")}
          </div>
        </fieldset>
        <label>
          <span>Ability</span>
          <select id="evidence-ability" required>
            <option value="">Select</option>
            ${["High", "Middle", "Low", "Mixed"].map((ability) => `<option value="${ability}">${ability}</option>`).join("")}
          </select>
        </label>
        <fieldset>
          <legend>Five pillars</legend>
          <div class="pillar-checks pillar-field-checks">
            ${pillarNames.map((name) => `
              <label class="check-row">
                <input type="checkbox" value="${name}">
                <span>${name}</span>
              </label>
            `).join("")}
          </div>
        </fieldset>
        <label class="wide-field">
          <span>Comment</span>
          <textarea id="evidence-comment" rows="5" placeholder="Reflection, context, impact, next step"></textarea>
        </label>
        <label class="wide-field">
          <span>Images or files</span>
          <input type="file" id="evidence-files" multiple>
        </label>
        <div class="paste-zone" id="evidence-paste-zone" tabindex="0">
          <strong>Paste screenshot</strong>
          <span>Click here, then press Ctrl+V to attach a copied screenshot as an evidence file.</span>
        </div>
        <div class="pasted-files" id="pasted-evidence-files" aria-live="polite"></div>
        <div class="evidence-actions">
          <button type="submit" class="primary-action">Save evidence</button>
          <button type="button" class="secondary-action" id="export-evidence">Export backup</button>
          <button type="button" class="danger-action" id="clear-evidence">Clear all evidence</button>
          <label class="import-button">
            <span>Import backup</span>
            <input type="file" id="import-evidence" accept="application/json">
          </label>
        </div>
      </form>
      <section class="evidence-list" id="evidence-list" aria-live="polite"></section>
      <section class="evidence-form pdf-options">
        <h3>PDF summary</h3>
        <label>
          <span>Include</span>
          <select id="pdf-include">
            <option value="both">Evidence and CPD</option>
            <option value="evidence">Evidence only</option>
            <option value="cpd">CPD only</option>
          </select>
        </label>
        <label>
          <span>Year range</span>
          <select id="pdf-phase">
            <option value="all">All years</option>
            <option value="ks3">KS3 only (Years 7-9)</option>
            <option value="ks4">KS4 only (Years 10-11)</option>
          </select>
        </label>
        <button type="button" class="primary-action" id="export-evidence-pdf">Export PDF summary</button>
      </section>
      <section class="evidence-form sync-options">
        <h3>Cloud sync</h3>
        <p>Use a private GitHub Gist to see the same evidence log on another device. Push from this device, then pull on your phone or another computer when online.</p>
        <label>
          <span>GitHub token</span>
          <input type="password" id="sync-token" autocomplete="off" placeholder="Token with gist permission">
        </label>
        <label>
          <span>Gist ID</span>
          <input type="text" id="sync-gist-id" placeholder="Leave blank first time to create a private gist">
        </label>
        <div class="evidence-actions">
          <button type="button" class="secondary-action" id="save-sync-settings">Save sync settings</button>
          <button type="button" class="primary-action" id="push-cloud-sync">Push to cloud</button>
          <button type="button" class="secondary-action" id="pull-cloud-sync">Pull from cloud</button>
          <button type="button" class="danger-action" id="clear-sync-settings">Clear sync settings</button>
        </div>
        <p class="sync-status" id="sync-status" aria-live="polite"></p>
      </section>
      <form class="evidence-form cpd-form" id="cpd-form">
        <h3>CPD log</h3>
        <label>
          <span>Date completed</span>
          <input type="date" id="cpd-date" required>
        </label>
        <label>
          <span>Course title</span>
          <input type="text" id="cpd-title" required placeholder="Course, webinar or reading title">
        </label>
        <label>
          <span>Provider</span>
          <input type="text" id="cpd-provider" placeholder="STEM Learning, National College, EEF...">
        </label>
        <label>
          <span>Hours</span>
          <input type="number" id="cpd-hours" min="0" step="0.25" placeholder="Optional">
        </label>
        <fieldset>
          <legend>Pillars linked</legend>
          <div class="pillar-checks cpd-pillar-checks">
            ${pillarNames.map((name) => `
              <label class="check-row">
                <input type="checkbox" value="${name}">
                <span>${name}</span>
              </label>
            `).join("")}
          </div>
        </fieldset>
        <label class="wide-field">
          <span>Reflection / impact</span>
          <textarea id="cpd-comment" rows="4" placeholder="What changed in your practice or department work?"></textarea>
        </label>
        <label class="wide-field">
          <span>CPD evidence images or files</span>
          <input type="file" id="cpd-files" multiple>
        </label>
        <div class="evidence-actions">
          <button type="submit" class="primary-action">Save CPD</button>
          <button type="button" class="danger-action" id="clear-cpd">Clear all CPD</button>
        </div>
      </form>
      <section class="evidence-list" id="cpd-list" aria-live="polite"></section>
    </section>
  `;

  document.querySelector("#evidence-date").valueAsDate = new Date();
  document.querySelector("#cpd-date").valueAsDate = new Date();
  if (linkedSubcategory?.pillarTitle) {
    const matchingPillar = [...document.querySelectorAll(".pillar-field-checks input")]
      .find((input) => input.value === linkedSubcategory.pillarTitle);
    if (matchingPillar) matchingPillar.checked = true;
  }
  document.querySelector("#evidence-form").addEventListener("submit", handleEvidenceSubmit);
  document.querySelector("#cpd-form").addEventListener("submit", handleCpdSubmit);
  document.querySelector("#evidence-paste-zone").addEventListener("paste", handleEvidencePaste);
  document.querySelector("#export-evidence-pdf").addEventListener("click", exportEvidencePdf);
  document.querySelector("#export-evidence").addEventListener("click", exportEvidence);
  document.querySelector("#import-evidence").addEventListener("change", importEvidence);
  document.querySelector("#clear-evidence").addEventListener("click", clearEvidence);
  document.querySelector("#clear-cpd").addEventListener("click", clearCpd);
  document.querySelector("#save-sync-settings").addEventListener("click", saveCloudSyncSettingsFromForm);
  document.querySelector("#push-cloud-sync").addEventListener("click", pushCloudSync);
  document.querySelector("#pull-cloud-sync").addEventListener("click", pullCloudSync);
  document.querySelector("#clear-sync-settings").addEventListener("click", clearCloudSyncSettings);
  populateCloudSyncSettings();
  renderEvidencePosts();
  renderCpdCourses();
  renderPastedEvidenceFiles();
}

async function handleEvidenceSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const fileInput = document.querySelector("#evidence-files");
  const selectedYears = [...form.querySelectorAll(".year-checks input:checked")].map((input) => input.value);
  const selectedPillars = [...form.querySelectorAll(".pillar-field-checks input:checked")].map((input) => input.value);
  const selectedSubcategory = findSubcategory(document.querySelector("#evidence-subcategory").value);
  if (!selectedYears.length) {
    alert("Select at least one year group.");
    return;
  }
  const uploadedFiles = await Promise.all([...fileInput.files].map(readEvidenceFile));
  const files = [...uploadedFiles, ...pastedEvidenceFiles];
  const post = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    date: document.querySelector("#evidence-date").value,
    yearGroups: selectedYears,
    ability: document.querySelector("#evidence-ability").value,
    pillars: selectedPillars,
    subcategoryId: selectedSubcategory?.id || "",
    subcategoryTitle: selectedSubcategory?.title || "",
    subcategoryPillar: selectedSubcategory?.pillarTitle || "",
    comment: document.querySelector("#evidence-comment").value.trim(),
    files,
    createdAt: new Date().toISOString()
  };
  const posts = [post, ...loadEvidencePosts()];
  saveEvidencePosts(posts);
  form.reset();
  pastedEvidenceFiles = [];
  sessionStorage.removeItem("pendingEvidenceSubcategory");
  document.querySelector("#evidence-date").valueAsDate = new Date();
  renderPastedEvidenceFiles();
  renderEvidencePosts();
}

async function handleQuickEvidenceSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const selectedYears = [...form.querySelectorAll(".quick-year-checks input:checked")].map((input) => input.value);
  const selectedSubcategory = findSubcategory(document.querySelector("#quick-evidence-subcategory").value);
  if (!selectedYears.length) {
    alert("Select at least one year group.");
    return;
  }
  const fileInput = document.querySelector("#quick-evidence-files");
  const files = await Promise.all([...fileInput.files].map(readEvidenceFile));
  const post = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    date: document.querySelector("#quick-evidence-date").value,
    yearGroups: selectedYears,
    ability: document.querySelector("#quick-evidence-ability").value,
    pillars: selectedSubcategory?.pillarTitle ? [selectedSubcategory.pillarTitle] : [],
    subcategoryId: selectedSubcategory?.id || "",
    subcategoryTitle: selectedSubcategory?.title || "",
    subcategoryPillar: selectedSubcategory?.pillarTitle || "",
    comment: document.querySelector("#quick-evidence-comment").value.trim(),
    files,
    quickAdd: true,
    createdAt: new Date().toISOString()
  };
  saveEvidencePosts([post, ...loadEvidencePosts()]);
  form.reset();
  document.querySelector("#quick-evidence-date").valueAsDate = new Date();
  closeQuickAdd();
  renderEvidencePosts();
}

async function handleEvidencePaste(event) {
  event.preventDefault();
  const imageItems = [...event.clipboardData.items].filter((item) => item.type.startsWith("image/"));
  if (!imageItems.length) {
    alert("No screenshot image found on the clipboard.");
    return;
  }
  const newFiles = await Promise.all(imageItems.map(async (item, index) => {
    const file = item.getAsFile();
    const saved = await readEvidenceFile(file);
    const extension = file.type.includes("jpeg") ? "jpg" : "png";
    return {
      ...saved,
      name: `pasted-screenshot-${new Date().toISOString().replace(/[:.]/g, "-")}-${index + 1}.${extension}`
    };
  }));
  pastedEvidenceFiles = [...pastedEvidenceFiles, ...newFiles];
  renderPastedEvidenceFiles();
}

function renderPastedEvidenceFiles() {
  const container = document.querySelector("#pasted-evidence-files");
  if (!container) return;
  if (!pastedEvidenceFiles.length) {
    container.innerHTML = "";
    return;
  }
  container.innerHTML = `
    <strong>Ready to save as evidence files</strong>
    ${pastedEvidenceFiles.map((file, index) => `
      <span class="pasted-file-chip">
        ${file.name}
        <button type="button" data-pasted-index="${index}">Remove</button>
      </span>
    `).join("")}
  `;
  container.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      pastedEvidenceFiles = pastedEvidenceFiles.filter((_, index) => index !== Number(button.dataset.pastedIndex));
      renderPastedEvidenceFiles();
    });
  });
}

async function handleCpdSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const fileInput = document.querySelector("#cpd-files");
  const selectedPillars = [...form.querySelectorAll(".cpd-pillar-checks input:checked")].map((input) => input.value);
  const files = await Promise.all([...fileInput.files].map(readEvidenceFile));
  const course = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    date: document.querySelector("#cpd-date").value,
    title: document.querySelector("#cpd-title").value.trim(),
    provider: document.querySelector("#cpd-provider").value.trim(),
    hours: document.querySelector("#cpd-hours").value,
    pillars: selectedPillars,
    comment: document.querySelector("#cpd-comment").value.trim(),
    files,
    createdAt: new Date().toISOString()
  };
  saveCpdCourses([course, ...loadCpdCourses()]);
  form.reset();
  document.querySelector("#cpd-date").valueAsDate = new Date();
  renderCpdCourses();
}

function handleQuickCpdSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const link = document.querySelector("#quick-cpd-link").value.trim();
  const note = document.querySelector("#quick-cpd-comment").value.trim();
  const course = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    date: document.querySelector("#quick-cpd-date").value,
    title: document.querySelector("#quick-cpd-title").value.trim(),
    provider: document.querySelector("#quick-cpd-provider").value.trim(),
    hours: "",
    pillars: [],
    comment: [note, link ? `Link/reference: ${link}` : ""].filter(Boolean).join("\n"),
    files: [],
    quickAdd: true,
    createdAt: new Date().toISOString()
  };
  saveCpdCourses([course, ...loadCpdCourses()]);
  form.reset();
  document.querySelector("#quick-cpd-date").valueAsDate = new Date();
  closeQuickAdd();
  renderCpdCourses();
}

async function handleResourceSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const subcategory = findSubcategory(document.querySelector("#resource-subcategory").value);
  const fileInput = document.querySelector("#resource-file");
  const file = fileInput.files[0] ? await readEvidenceFile(fileInput.files[0]) : null;
  if (!subcategory) {
    alert("Choose a subcategory for this resource.");
    return;
  }
  const resource = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    subcategoryId: subcategory.id,
    subcategoryTitle: subcategory.title,
    subcategoryPillar: subcategory.pillarTitle,
    type: document.querySelector("#resource-type").value,
    title: document.querySelector("#resource-title").value.trim(),
    url: document.querySelector("#resource-url").value.trim(),
    note: document.querySelector("#resource-note").value.trim(),
    file,
    createdAt: new Date().toISOString()
  };
  saveSubcategoryResources([resource, ...loadSubcategoryResources()]);
  form.reset();
  renderSubcategoryResources();
}

function handleTriedStrategySubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const subcategory = findSubcategory(document.querySelector("#strategy-subcategory").value);
  const strategy = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    subcategoryId: subcategory?.id || "",
    subcategoryTitle: subcategory?.title || "",
    subcategoryPillar: subcategory?.pillarTitle || "",
    title: document.querySelector("#strategy-title").value.trim(),
    duration: document.querySelector("#strategy-duration").value.trim(),
    context: document.querySelector("#strategy-context").value,
    impact: document.querySelector("#strategy-impact").value.trim(),
    notes: document.querySelector("#strategy-notes").value.trim(),
    createdAt: new Date().toISOString()
  };
  saveTriedStrategies([strategy, ...loadTriedStrategies()]);
  form.reset();
  renderTriedStrategies();
}

function readEvidenceFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve({
      name: file.name,
      type: file.type || "application/octet-stream",
      size: file.size,
      dataUrl: reader.result
    });
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function renderTriedStrategies() {
  const list = document.querySelector("#strategy-list");
  if (!list) return;
  const strategies = loadTriedStrategies();
  if (!strategies.length) {
    list.innerHTML = `<article class="empty-evidence">No tried-and-worked strategies saved yet.</article>`;
    return;
  }
  list.innerHTML = strategies.map((strategy) => `
    <article class="strategy-card" data-id="${strategy.id}">
      <div class="evidence-post-head">
        <div>
          <div class="tag-row">
            <span class="tag">${escapeHtml(strategy.context || "Strategy")}</span>
            <span class="time-badge">${escapeHtml(strategy.duration || "Timing not set")}</span>
            ${strategy.subcategoryTitle ? `<span class="count-badge">${escapeHtml(strategy.subcategoryPillar)}: ${escapeHtml(strategy.subcategoryTitle)}</span>` : ""}
          </div>
          <h3>${escapeHtml(strategy.title || "Untitled strategy")}</h3>
        </div>
        <button type="button" class="delete-strategy" data-id="${strategy.id}">Delete strategy</button>
      </div>
      <p class="evidence-comment">${escapeHtml(strategy.impact || "")}</p>
      ${strategy.notes ? `<p><strong>Next time:</strong> ${escapeHtml(strategy.notes)}</p>` : ""}
    </article>
  `).join("");
  list.querySelectorAll(".delete-strategy").forEach((button) => {
    button.addEventListener("click", () => {
      if (!confirm("Delete this tried strategy?")) return;
      saveTriedStrategies(loadTriedStrategies().filter((strategy) => strategy.id !== button.dataset.id));
      renderTriedStrategies();
    });
  });
}

function renderSubcategoryResources() {
  const list = document.querySelector("#resource-list");
  if (!list) return;
  const resources = loadSubcategoryResources();
  if (!resources.length) {
    list.innerHTML = `<article class="empty-evidence">No saved subcategory resources yet.</article>`;
    return;
  }
  list.innerHTML = resources.map((resource) => `
    <article class="resource-card" data-id="${resource.id}">
      <div class="evidence-post-head">
        <div>
          <span class="tag">${escapeHtml(resource.type || "Resource")}</span>
          <h3>${escapeHtml(resource.title || "Untitled resource")}</h3>
          <p>${escapeHtml(resource.subcategoryPillar || "-")} | ${escapeHtml(resource.subcategoryTitle || "-")}</p>
        </div>
        <button type="button" class="delete-resource" data-id="${resource.id}">Delete resource</button>
      </div>
      ${resource.url ? resourceReference(resource.url) : ""}
      ${resource.note ? `<p class="evidence-comment">${escapeHtml(resource.note)}</p>` : ""}
      ${resource.file ? `<div class="evidence-files">${filePreview(resource.file)}</div>` : ""}
    </article>
  `).join("");
  list.querySelectorAll(".delete-resource").forEach((button) => {
    button.addEventListener("click", () => {
      if (!confirm("Delete this saved resource?")) return;
      saveSubcategoryResources(loadSubcategoryResources().filter((resource) => resource.id !== button.dataset.id));
      renderSubcategoryResources();
    });
  });
}

function renderEvidencePosts() {
  const posts = loadEvidencePosts();
  const list = document.querySelector("#evidence-list");
  if (!list) return;
  if (!posts.length) {
    list.innerHTML = `<article class="empty-evidence">No evidence posts yet.</article>`;
    return;
  }
  list.innerHTML = posts.map((post) => `
    <article class="evidence-post" data-id="${post.id}">
      <div class="evidence-post-head">
        <div>
          <h3>${post.date || "No date"}</h3>
          <p>${formatYearGroups(post)} | ${post.ability || "-"} ability</p>
        </div>
        <button type="button" class="delete-evidence" data-id="${post.id}">Delete</button>
      </div>
      <div class="evidence-tags">
        ${post.subcategoryTitle ? `<span class="tag">${escapeHtml(post.subcategoryPillar || "Subcategory")}: ${escapeHtml(post.subcategoryTitle)}</span>` : ""}
        ${(post.pillars || []).map((item) => `<span class="tag">${item}</span>`).join("")}
      </div>
      ${post.comment ? `<p class="evidence-comment">${post.comment}</p>` : ""}
      ${post.files?.length ? `<div class="evidence-files">${post.files.map(filePreview).join("")}</div>` : ""}
    </article>
  `).join("");
  list.querySelectorAll(".delete-evidence").forEach((button) => {
    button.addEventListener("click", () => {
      if (!confirm("Delete this evidence post?")) return;
      saveEvidencePosts(loadEvidencePosts().filter((post) => post.id !== button.dataset.id));
      renderEvidencePosts();
    });
  });
}

function renderCpdCourses() {
  const courses = loadCpdCourses();
  const list = document.querySelector("#cpd-list");
  if (!list) return;
  if (!courses.length) {
    list.innerHTML = `<article class="empty-evidence">No CPD courses logged yet.</article>`;
    return;
  }
  list.innerHTML = courses.map((course) => `
    <article class="evidence-post cpd-post" data-id="${course.id}">
      <div class="evidence-post-head">
        <div>
          <h3>${course.title || "Untitled CPD"}</h3>
          <p>${course.date || "No date"} | ${course.provider || "No provider"}${course.hours ? ` | ${course.hours} hours` : ""}</p>
        </div>
        <button type="button" class="delete-cpd" data-id="${course.id}">Delete course</button>
      </div>
      <div class="evidence-tags">
        ${(course.pillars || []).map((item) => `<span class="tag">${item}</span>`).join("")}
      </div>
      ${course.comment ? `<p class="evidence-comment">${course.comment}</p>` : ""}
      ${course.files?.length ? `<div class="evidence-files">${course.files.map(filePreview).join("")}</div>` : ""}
    </article>
  `).join("");
  list.querySelectorAll(".delete-cpd").forEach((button) => {
    button.addEventListener("click", () => {
      if (!confirm("Delete this CPD course?")) return;
      saveCpdCourses(loadCpdCourses().filter((course) => course.id !== button.dataset.id));
      renderCpdCourses();
    });
  });
}

function filePreview(file) {
  const size = file.size ? `${Math.ceil(file.size / 1024)} KB` : "File";
  if (file.type?.startsWith("image/")) {
    return `
      <figure class="evidence-image">
        <img src="${file.dataUrl}" alt="${file.name}">
        <figcaption><a href="${file.dataUrl}" download="${file.name}">${file.name}</a> (${size})</figcaption>
      </figure>
    `;
  }
  return `<a class="file-chip" href="${file.dataUrl}" download="${file.name}">${file.name} (${size})</a>`;
}

function resourceReference(value) {
  const text = String(value).trim();
  if (/^https?:\/\//i.test(text)) {
    return `<p><a href="${escapeHtml(text)}" target="_blank" rel="noopener">${escapeHtml(text)}</a></p>`;
  }
  return `<p><strong>Reference:</strong> ${escapeHtml(text)}</p>`;
}

function buildBackupPayload() {
  return {
    evidencePosts: loadEvidencePosts(),
    cpdCourses: loadCpdCourses(),
    pinnedSubcategories: loadPinnedSubcategories(),
    subcategoryResources: loadSubcategoryResources(),
    triedStrategies: loadTriedStrategies(),
    ragRatings: loadRagRatings(),
    exportedAt: new Date().toISOString()
  };
}

function applyBackupPayload(imported) {
  if (Array.isArray(imported)) {
    saveEvidencePosts(imported);
  } else {
    saveEvidencePosts(Array.isArray(imported.evidencePosts) ? imported.evidencePosts : []);
    saveCpdCourses(Array.isArray(imported.cpdCourses) ? imported.cpdCourses : []);
    savePinnedSubcategories(Array.isArray(imported.pinnedSubcategories) ? imported.pinnedSubcategories : loadPinnedSubcategories());
    saveSubcategoryResources(Array.isArray(imported.subcategoryResources) ? imported.subcategoryResources : loadSubcategoryResources());
    saveTriedStrategies(Array.isArray(imported.triedStrategies) ? imported.triedStrategies : loadTriedStrategies());
    saveRagRatings(imported.ragRatings && typeof imported.ragRatings === "object" ? imported.ragRatings : loadRagRatings());
  }
  renderEvidencePosts();
  renderCpdCourses();
  renderTriedStrategies();
  refreshWeeklyUpdates();
}

function exportEvidence() {
  const backup = buildBackupPayload();
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `mr-forbes-evidence-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  URL.revokeObjectURL(url);
}

function loadCloudSyncSettings() {
  try {
    return JSON.parse(localStorage.getItem(cloudSyncSettingsKey) || "{}");
  } catch {
    return {};
  }
}

function saveCloudSyncSettings(settings) {
  localStorage.setItem(cloudSyncSettingsKey, JSON.stringify(settings));
}

function populateCloudSyncSettings() {
  const settings = loadCloudSyncSettings();
  const tokenInput = document.querySelector("#sync-token");
  const gistInput = document.querySelector("#sync-gist-id");
  if (tokenInput) tokenInput.value = settings.token || "";
  if (gistInput) gistInput.value = settings.gistId || "";
  setCloudSyncStatus(settings.gistId ? `Ready to sync with Gist ${settings.gistId}.` : "No cloud sync Gist connected yet.");
}

function cloudSyncSettingsFromForm() {
  return {
    token: document.querySelector("#sync-token")?.value.trim() || "",
    gistId: document.querySelector("#sync-gist-id")?.value.trim() || ""
  };
}

function saveCloudSyncSettingsFromForm() {
  const settings = cloudSyncSettingsFromForm();
  saveCloudSyncSettings(settings);
  setCloudSyncStatus(settings.gistId ? "Sync settings saved." : "Sync settings saved. Push to cloud will create a private Gist.");
}

function clearCloudSyncSettings() {
  if (!confirm("Clear saved cloud sync settings on this device? This will not delete the GitHub Gist.")) return;
  localStorage.removeItem(cloudSyncSettingsKey);
  populateCloudSyncSettings();
  setCloudSyncStatus("Cloud sync settings cleared on this device.");
}

function setCloudSyncStatus(message) {
  const status = document.querySelector("#sync-status");
  if (status) status.textContent = message;
}

async function pushCloudSync() {
  const settings = cloudSyncSettingsFromForm();
  if (!settings.token) {
    setCloudSyncStatus("Add a GitHub token with gist permission first.");
    return;
  }
  setCloudSyncStatus("Pushing evidence log to cloud...");
  const backup = buildBackupPayload();
  const body = {
    description: "Mr Forbes Science Teaching Strategy Hub evidence sync",
    public: false,
    files: {
      [cloudSyncFilename]: {
        content: JSON.stringify(backup, null, 2)
      }
    }
  };
  try {
    const url = settings.gistId ? `https://api.github.com/gists/${encodeURIComponent(settings.gistId)}` : "https://api.github.com/gists";
    const response = await fetch(url, {
      method: settings.gistId ? "PATCH" : "POST",
      headers: githubSyncHeaders(settings.token),
      body: JSON.stringify(body)
    });
    if (!response.ok) throw new Error(await githubErrorMessage(response));
    const gist = await response.json();
    const saved = { token: settings.token, gistId: gist.id };
    saveCloudSyncSettings(saved);
    populateCloudSyncSettings();
    setCloudSyncStatus(`Cloud sync saved ${new Date().toLocaleString("en-GB")}. Use this Gist ID on another device: ${gist.id}`);
  } catch (error) {
    setCloudSyncStatus(`Cloud sync failed: ${error.message}`);
  }
}

async function pullCloudSync() {
  const settings = cloudSyncSettingsFromForm();
  if (!settings.token || !settings.gistId) {
    setCloudSyncStatus("Add your GitHub token and Gist ID first.");
    return;
  }
  if (!confirm("Pulling from cloud will replace the evidence, CPD, resources, strategy bank and RAG ratings saved in this browser. Continue?")) return;
  setCloudSyncStatus("Pulling evidence log from cloud...");
  try {
    const response = await fetch(`https://api.github.com/gists/${encodeURIComponent(settings.gistId)}`, {
      headers: githubSyncHeaders(settings.token)
    });
    if (!response.ok) throw new Error(await githubErrorMessage(response));
    const gist = await response.json();
    const file = gist.files?.[cloudSyncFilename] || Object.values(gist.files || {}).find((item) => item.filename?.endsWith(".json"));
    if (!file?.content) throw new Error("No evidence sync JSON file was found in that Gist.");
    applyBackupPayload(JSON.parse(file.content));
    saveCloudSyncSettings(settings);
    setCloudSyncStatus(`Pulled cloud sync ${new Date().toLocaleString("en-GB")}. This device now has a local offline copy.`);
  } catch (error) {
    setCloudSyncStatus(`Cloud pull failed: ${error.message}`);
  }
}

function githubSyncHeaders(token) {
  return {
    "Accept": "application/vnd.github+json",
    "Content-Type": "application/json",
    "Authorization": `Bearer ${token}`,
    "X-GitHub-Api-Version": "2022-11-28"
  };
}

async function githubErrorMessage(response) {
  try {
    const data = await response.json();
    return data.message || `${response.status} ${response.statusText}`;
  } catch {
    return `${response.status} ${response.statusText}`;
  }
}

function clearEvidence() {
  const posts = loadEvidencePosts();
  if (!posts.length) {
    alert("There is no evidence to clear.");
    return;
  }
  if (!confirm("Delete all saved evidence on this browser? Export a backup first if you need one.")) return;
  saveEvidencePosts([]);
  renderEvidencePosts();
}

function clearCpd() {
  const courses = loadCpdCourses();
  if (!courses.length) {
    alert("There is no CPD to clear.");
    return;
  }
  if (!confirm("Delete all saved CPD courses on this browser? Export a backup first if you need one.")) return;
  saveCpdCourses([]);
  renderCpdCourses();
}

function exportEvidencePdf() {
  const includeMode = document.querySelector("#pdf-include")?.value || "both";
  const phase = document.querySelector("#pdf-phase")?.value || "all";
  const includeEvidence = includeMode === "both" || includeMode === "evidence";
  const includeCpd = includeMode === "both" || includeMode === "cpd";
  const posts = includeEvidence ? filterEvidenceByPhase(loadEvidencePosts(), phase) : [];
  const courses = includeCpd ? loadCpdCourses() : [];
  if (!posts.length && !courses.length) {
    alert("There is no evidence or CPD matching those export options.");
    return;
  }
  const sorted = [...posts].sort((a, b) => (a.date || "").localeCompare(b.date || ""));
  const rows = sorted.map((post, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>${escapeHtml(post.date || "-")}</td>
      <td>${escapeHtml(formatYearGroups(post))}</td>
      <td>${escapeHtml(post.ability || "-")}</td>
      <td>${escapeHtml((post.pillars || []).join(", ") || "-")}</td>
      <td>${escapeHtml(post.comment || "-")}</td>
    </tr>
  `).join("");
  const sortedCourses = [...courses].sort((a, b) => (a.date || "").localeCompare(b.date || ""));
  const cpdRows = sortedCourses.map((course, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>${escapeHtml(course.date || "-")}</td>
      <td>${escapeHtml(course.title || "-")}</td>
      <td>${escapeHtml(course.provider || "-")}</td>
      <td>${escapeHtml(course.comment || "-")}</td>
    </tr>
  `).join("");
  const report = window.open("", "_blank");
  if (!report) {
    alert("Allow pop-ups to create the PDF summary.");
    return;
  }
  report.document.write(`
    <!doctype html>
    <html lang="en">
    <head>
      <meta charset="utf-8">
      <title>Mr Forbes Evidence Summary</title>
      <style>
        body { font-family: Arial, Helvetica, sans-serif; color: #172126; margin: 28px; }
        h1 { margin: 0 0 8px; font-size: 28px; }
        p { color: #52616b; margin: 0 0 18px; }
        table { width: 100%; border-collapse: collapse; font-size: 12px; }
        th, td { border: 1px solid #cfd8d3; padding: 7px; vertical-align: top; text-align: left; }
        th { background: #f1f4f2; }
        tr { break-inside: avoid; }
        .meta { margin-bottom: 18px; }
        h2 { margin-top: 24px; font-size: 20px; }
        @page { margin: 16mm; }
      </style>
    </head>
    <body>
      <h1>Mr Forbes Evidence Summary</h1>
      <p class="meta">Generated ${new Date().toLocaleDateString("en-GB")} | Export: ${escapeHtml(pdfModeLabel(includeMode))} | Years: ${escapeHtml(phaseLabel(phase))} | ${posts.length} evidence row${posts.length === 1 ? "" : "s"} | ${courses.length} CPD row${courses.length === 1 ? "" : "s"}</p>
      ${includeEvidence ? `<h2>Teaching evidence</h2>
      ${posts.length ? `<table>
        <thead>
          <tr>
            <th>#</th>
            <th>Date</th>
            <th>Class</th>
            <th>Ability</th>
            <th>Pillar met</th>
            <th>Comment / what was achieved</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>` : `<p>No teaching evidence matching this filter.</p>`}` : ""}
      ${includeCpd ? `<h2>CPD log</h2>
      ${courses.length ? `<table>
        <thead>
          <tr>
            <th>#</th>
            <th>Date completed</th>
            <th>Course title</th>
            <th>Organisation</th>
            <th>Reflection / what was achieved</th>
          </tr>
        </thead>
        <tbody>${cpdRows}</tbody>
      </table>` : `<p>No CPD logged.</p>`}` : ""}
      <script>
        window.addEventListener("load", () => {
          window.print();
        });
      <\/script>
    </body>
    </html>
  `);
  report.document.close();
}

function filterEvidenceByPhase(posts, phase) {
  if (phase === "all") return posts;
  const allowed = phase === "ks3" ? ["7", "8", "9"] : ["10", "11"];
  return posts.filter((post) => normaliseYearGroups(post).some((year) => allowed.includes(year)));
}

function normaliseYearGroups(post) {
  if (Array.isArray(post.yearGroups) && post.yearGroups.length) return post.yearGroups.map(String);
  if (post.yearGroup) return [String(post.yearGroup)];
  return [];
}

function formatYearGroups(post) {
  const years = normaliseYearGroups(post);
  return years.length ? years.map((year) => `Year ${year}`).join(", ") : "-";
}

function pdfModeLabel(mode) {
  if (mode === "evidence") return "Evidence only";
  if (mode === "cpd") return "CPD only";
  return "Evidence and CPD";
}

function phaseLabel(phase) {
  if (phase === "ks3") return "KS3";
  if (phase === "ks4") return "KS4";
  return "All years";
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function importEvidence(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const imported = JSON.parse(reader.result);
      applyBackupPayload(imported);
    } catch {
      alert("That evidence backup could not be imported.");
    }
  };
  reader.readAsText(file);
}

function route() {
  const id = window.location.hash.replace("#", "") || "home";
  if (id === "home") {
    content.innerHTML = "";
    return;
  }
  if (id === "new-updates") {
    content.innerHTML = "";
    updatesHome.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  const pillar = strategyData.pillars[id];
  if (pillar) {
    renderPillar(pillar);
    content.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

window.addEventListener("hashchange", route);
route();
