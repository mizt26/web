// Main Application Logic for MIZT Zoology Portal (Zero Syntax Errors, Fully Interactive)

document.addEventListener("DOMContentLoaded", () => {
  // State Management with Safe LocalStorage Wrapper
  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  const state = {
    species: loadStorage("mizt_species", INITIAL_SPECIES),
    proposals: loadStorage("mizt_proposals", []),
    scrapbook: loadStorage("mizt_scrapbook", INITIAL_SCRAPBOOK),
    gallery: loadStorage("mizt_gallery", INITIAL_GALLERY),
    research: loadStorage("mizt_research", INITIAL_RESEARCH),
    magazines: loadStorage("mizt_magazines", INITIAL_MAGAZINES),
    members: loadStorage("mizt_members", [
      { name: "Arjun K", username: "arjun", email: "arjun@gmail.com", college: "Mar Ivanios College", batch: "Sem 5", year: "2026" },
      { name: "Meera S", username: "meera", email: "meera@gmail.com", college: "Mar Ivanios College", batch: "PG 2nd Year", year: "2026" }
    ]),
    currentUser: loadStorage("mizt_current_user", null),
    selectedKingdom: "All",
    calYear: 2026,
    calMonth: 11, // December (0-indexed)
    activeScrapbookDate: "2026-12-16",
    activeMagazine: null,
    flipPageIdx: 0
  };

  function saveState() {
    try {
      localStorage.setItem("mizt_species", JSON.stringify(state.species));
      localStorage.setItem("mizt_proposals", JSON.stringify(state.proposals));
      localStorage.setItem("mizt_scrapbook", JSON.stringify(state.scrapbook));
      localStorage.setItem("mizt_gallery", JSON.stringify(state.gallery));
      localStorage.setItem("mizt_research", JSON.stringify(state.research));
      localStorage.setItem("mizt_magazines", JSON.stringify(state.magazines));
      localStorage.setItem("mizt_members", JSON.stringify(state.members));
      localStorage.setItem("mizt_current_user", JSON.stringify(state.currentUser));
    } catch (e) {
      console.warn("Storage quota notice:", e);
    }
  }

  // ==================== NAVIGATION ====================
  function switchPage(pageId) {
    document.querySelectorAll(".page-section").forEach(sec => sec.classList.remove("active"));
    const target = document.getElementById(`page-${pageId}`);
    if (target) target.classList.add("active");

    document.querySelectorAll(".nav-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.page === pageId);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => switchPage(btn.dataset.page));
  });

  document.querySelectorAll("[data-nav]").forEach(el => {
    el.addEventListener("click", () => switchPage(el.dataset.nav));
  });

  // Modal Helpers
  function openModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add("open");
  }
  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove("open");
  }
  document.querySelectorAll("[data-close]").forEach(btn => {
    btn.addEventListener("click", () => closeModal(btn.dataset.close));
  });
  document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
    backdrop.addEventListener("click", e => {
      if (e.target === backdrop) backdrop.classList.remove("open");
    });
  });

  // ==================== AUTHENTICATION ====================
  function updateAuthUI() {
    const authArea = document.getElementById("authArea");
    if (state.currentUser) {
      authArea.innerHTML = `
        <button class="pill-btn-outline" id="logoutBtn" title="Click to sign out">
          ${state.currentUser.name} (${state.currentUser.batch}) &bull; Logout
        </button>
      `;
      document.getElementById("logoutBtn").addEventListener("click", () => {
        state.currentUser = null;
        saveState();
        updateAuthUI();
      });
    } else {
      authArea.innerHTML = `<button class="pill-btn" id="openAuthModalBtn">JOIN US &rarr;</button>`;
      document.getElementById("openAuthModalBtn").addEventListener("click", () => openModal("authModal"));
    }
  }

  document.querySelectorAll(".auth-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".auth-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      const mode = tab.dataset.auth;
      document.getElementById("loginForm").classList.toggle("hidden", mode !== "login");
      document.getElementById("registerForm").classList.toggle("hidden", mode !== "register");
    });
  });

  document.getElementById("registerForm").addEventListener("submit", e => {
    e.preventDefault();
    const newMember = {
      name: document.getElementById("regName").value.trim(),
      username: document.getElementById("regUsername").value.trim(),
      email: document.getElementById("regEmail").value.trim(),
      password: document.getElementById("regPassword").value,
      college: document.getElementById("regCollege").value.trim(),
      batch: document.getElementById("regBatch").value,
      year: document.getElementById("regBatchYear").value.trim()
    };
    state.members.push(newMember);
    state.currentUser = newMember;
    saveState();
    updateAuthUI();
    closeModal("authModal");
    alert(`Welcome to MIZT, ${newMember.name}!`);
  });

  document.getElementById("loginForm").addEventListener("submit", e => {
    e.preventDefault();
    const user = document.getElementById("loginUsername").value.trim();
    const pass = document.getElementById("loginPassword").value;
    const found = state.members.find(m => (m.username === user || m.email === user) && (!m.password || m.password === pass));
    if (found) {
      state.currentUser = found;
      saveState();
      updateAuthUI();
      closeModal("authModal");
    } else {
      alert("Invalid member credentials. Please check your username/email or register via Join Us.");
    }
  });

  // ==================== 5 KINGDOM CLASSIFICATION ====================
  function populatePhylumDropdown() {
    const select = document.getElementById("phylumFilterSelect");
    const phyla = [...new Set(state.species.map(s => s.phylum))];
    select.innerHTML = `<option value="All">All Phyla / Divisions</option>` +
      phyla.map(p => `<option value="${p}">${p}</option>`).join("");
  }

  function renderSpeciesGrid() {
    const grid = document.getElementById("speciesGrid");
    const query = document.getElementById("speciesSearchInput").value.toLowerCase();
    const phylumFilter = document.getElementById("phylumFilterSelect").value;

    const filtered = state.species.filter(sp => {
      const matchKingdom = state.selectedKingdom === "All" || sp.kingdom === state.selectedKingdom;
      const matchPhylum = phylumFilter === "All" || sp.phylum === phylumFilter;
      const matchSearch =
        sp.commonName.toLowerCase().includes(query) ||
        sp.scientificName.toLowerCase().includes(query) ||
        sp.phylum.toLowerCase().includes(query) ||
        (sp.subspecies && sp.subspecies.toLowerCase().includes(query));
      return matchKingdom && matchPhylum && matchSearch;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<p class="editorial-copy">No organisms match your current filter.</p>`;
      return;
    }

    grid.innerHTML = filtered.map(sp => `
      <article class="species-card">
        <img src="${sp.image}" alt="${sp.commonName}" />
        <div class="species-card-body">
          <span class="species-tag">${sp.kingdom} &bull; ${sp.phylum}</span>
          <h3>${sp.commonName}</h3>
          <div class="scientific-italic">${sp.scientificName}</div>
          <div class="taxon-mini-path">
            ${sp.kingdom} &rarr; ${sp.subkingdom} &rarr; ${sp.phylum} &rarr; ${sp.className} &rarr; ${sp.genus} &rarr; ${sp.subspecies || sp.species}
          </div>
          <ul class="bullet-points">
            ${sp.bullets.slice(0, 3).map(b => `<li>${b}</li>`).join("")}
          </ul>
          <button class="pill-btn-outline" data-species-id="${sp.id}">FULL TAXONOMY &amp; DETAILS &rarr;</button>
        </div>
      </article>
    `).join("");

    grid.querySelectorAll("[data-species-id]").forEach(btn => {
      btn.addEventListener("click", () => openSpeciesDetail(btn.dataset.speciesId));
    });
  }

  function openSpeciesDetail(id) {
    const sp = state.species.find(s => s.id === id);
    if (!sp) return;
    document.getElementById("sdKingdomBadge").textContent = `${sp.kingdom} / ${sp.subkingdom}`;
    document.getElementById("sdCommonName").textContent = sp.commonName;
    document.getElementById("sdScientificName").textContent = sp.scientificName;
    document.getElementById("sdImage").src = sp.image;
    document.getElementById("sdTaxonomyChain").innerHTML = `
      <strong>Kingdom:</strong> ${sp.kingdom} &rarr;
      <strong>Sub-kingdom:</strong> ${sp.subkingdom} &rarr;
      <strong>Phylum:</strong> ${sp.phylum} &rarr;
      <strong>Class:</strong> ${sp.className} &rarr;
      <strong>Order:</strong> ${sp.order} &rarr;
      <strong>Family:</strong> ${sp.family} &rarr;
      <strong>Genus:</strong> ${sp.genus} &rarr;
      <strong>Species:</strong> ${sp.species} &rarr;
      <strong>Sub-species:</strong> ${sp.subspecies || "N/A"}
    `;
    document.getElementById("sdBullets").innerHTML = sp.bullets.map(b => `<li>${b}</li>`).join("");
    document.getElementById("sdRecordedBy").textContent = `Recorded by: ${sp.recordedBy || "MIZT Member"}`;
    openModal("speciesDetailModal");
  }

  document.querySelectorAll(".k-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".k-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      state.selectedKingdom = tab.dataset.kingdom;
      renderSpeciesGrid();
    });
  });

  document.getElementById("speciesSearchInput").addEventListener("input", renderSpeciesGrid);
  document.getElementById("phylumFilterSelect").addEventListener("change", renderSpeciesGrid);

  // Propose Organism (Members Only)
  document.getElementById("openProposeSpeciesBtn").addEventListener("click", () => {
    if (!state.currentUser) {
      alert("Only registered MIZT members can propose a new organism. Please sign in or click Join Us.");
      openModal("authModal");
      return;
    }
    openModal("proposeSpeciesModal");
  });

  function readFileAsDataURL(fileInput) {
    return new Promise(resolve => {
      const file = fileInput.files && fileInput.files[0];
      if (!file) return resolve(null);
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.readAsDataURL(file);
    });
  }

  document.getElementById("proposeSpeciesForm").addEventListener("submit", async e => {
    e.preventDefault();
    const uploadedImg = await readFileAsDataURL(document.getElementById("propImageFile"));
    const imageUrl = uploadedImg || document.getElementById("propImageUrl").value.trim() || "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=700&q=80";
    const bulletsRaw = document.getElementById("propBullets").value.split("\n").map(l => l.trim()).filter(Boolean);

    const proposal = {
      id: "prop-" + Date.now(),
      commonName: document.getElementById("propCommon").value.trim(),
      scientificName: document.getElementById("propScientific").value.trim(),
      kingdom: document.getElementById("propKingdom").value,
      subkingdom: document.getElementById("propSubkingdom").value.trim(),
      phylum: document.getElementById("propPhylum").value.trim(),
      className: document.getElementById("propClass").value.trim(),
      order: document.getElementById("propOrder").value.trim(),
      family: document.getElementById("propFamily").value.trim(),
      genus: document.getElementById("propGenus").value.trim(),
      species: document.getElementById("propScientific").value.trim(),
      subspecies: document.getElementById("propSubspecies").value.trim() || "N/A",
      image: imageUrl,
      bullets: bulletsRaw,
      recordedBy: `${state.currentUser.name} (${state.currentUser.batch})`
    };

    state.proposals.push(proposal);
    saveState();
    e.target.reset();
    closeModal("proposeSpeciesModal");
    alert("Your organism proposal has been sent to the Admin Portal for proofreading!");
  });

  // ==================== CALENDAR & WHITEBOARD SCRAPBOOK ====================
  const MONTH_NAMES = ["January","February","March","April","May","June","July","August","September","October","November","December"];

  function renderCalendar() {
    const grid = document.getElementById("calendarGrid");
    document.getElementById("calendarMonthLabel").textContent = `${MONTH_NAMES[state.calMonth]} ${state.calYear}`;

    const firstDay = new Date(state.calYear, state.calMonth, 1).getDay();
    const daysInMonth = new Date(state.calYear, state.calMonth + 1, 0).getDate();

    let html = "";
    for (let i = 0; i < firstDay; i++) {
      html += `<div class="cal-day empty"></div>`;
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const mm = String(state.calMonth + 1).padStart(2, "0");
      const dd = String(day).padStart(2, "0");
      const mmdd = `${mm}-${dd}`;
      const fullDate = `${state.calYear}-${mmdd}`;
      const specialName = SPECIAL_WILDLIFE_DAYS[mmdd] || "";
      const entries = state.scrapbook[fullDate] || [];

      html += `
        <div class="cal-day ${specialName ? "special-day" : ""}" data-cal-date="${fullDate}">
          <span class="cal-day-num">${day}</span>
          ${specialName ? `<span class="cal-special-label">${specialName}</span>` : ""}
          ${entries.length ? `<span class="cal-entry-count">&bull; ${entries.length} Memory Pin(s)</span>` : ""}
        </div>
      `;
    }
    grid.innerHTML = html;

    grid.querySelectorAll("[data-cal-date]").forEach(cell => {
      cell.addEventListener("click", () => openScrapbook(cell.dataset.calDate));
    });
  }

  document.getElementById("prevMonthBtn").addEventListener("click", () => {
    state.calMonth--;
    if (state.calMonth < 0) { state.calMonth = 11; state.calYear--; }
    renderCalendar();
  });

  document.getElementById("nextMonthBtn").addEventListener("click", () => {
    state.calMonth++;
    if (state.calMonth > 11) { state.calMonth = 0; state.calYear++; }
    renderCalendar();
  });

  function openScrapbook(fullDate) {
    state.activeScrapbookDate = fullDate;
    const mmdd = fullDate.slice(5);
    const special = SPECIAL_WILDLIFE_DAYS[mmdd];
    document.getElementById("scrapbookDateBadge").textContent = fullDate;
    document.getElementById("scrapbookTitle").textContent = special ? `${special} — Scrapbook` : `Batch & Field Whiteboard (${fullDate})`;
    document.getElementById("scrapbookSpecialNote").textContent = special
      ? "Special Zoology & Wildlife Observance — Members can pin Polaroids, essays, and field videos from this celebration."
      : "Click below to pin Polaroid moments, write essays about your day, or attach videos.";
    renderWhiteboardItems();
    openModal("scrapbookModal");
  }

  function renderWhiteboardItems() {
    const canvas = document.getElementById("whiteboardCanvas");
    const items = state.scrapbook[state.activeScrapbookDate] || [];
    if (items.length === 0) {
      canvas.innerHTML = `<p style="color:#666; margin:auto;">This date's whiteboard is clean. Members can pin the first Polaroid or day log!</p>`;
      return;
    }

    canvas.innerHTML = items.map(item => {
      if (item.type === "polaroid") {
        return `
          <div class="polaroid-card">
            <img src="${item.image}" alt="Polaroid" />
            <div class="polaroid-caption">${item.caption}</div>
            <div class="polaroid-meta">Pinned by ${item.author}</div>
          </div>
        `;
      }
      if (item.type === "essay") {
        return `
          <div class="essay-sticky">
            <h4>${item.title}</h4>
            <p>${item.body}</p>
            <div class="polaroid-meta" style="margin-top:8px;">Written by ${item.author}</div>
          </div>
        `;
      }
      if (item.type === "video") {
        return `
          <div class="video-pin">
            <strong>${item.title}</strong>
            <p style="font-size:0.75rem; color:#aaa; margin:6px 0;">Field Video by ${item.author}</p>
            <a href="${item.url}" target="_blank" class="pill-btn" style="padding:6px 12px; font-size:0.7rem;">Watch Video &rarr;</a>
          </div>
        `;
      }
      return "";
    }).join("");
  }

  function requireMemberForScrapbook(formId) {
    if (!state.currentUser) {
      alert("Only MIZT members can pin Polaroids, essays, or videos to the calendar whiteboard. Please sign in first.");
      openModal("authModal");
      return;
    }
    ["addPolaroidForm", "addEssayForm", "addVideoForm"].forEach(id => {
      document.getElementById(id).classList.toggle("hidden", id !== formId);
    });
  }

  document.getElementById("togglePolaroidFormBtn").addEventListener("click", () => requireMemberForScrapbook("addPolaroidForm"));
  document.getElementById("toggleEssayFormBtn").addEventListener("click", () => requireMemberForScrapbook("addEssayForm"));
  document.getElementById("toggleVideoFormBtn").addEventListener("click", () => requireMemberForScrapbook("addVideoForm"));

  document.getElementById("addPolaroidForm").addEventListener("submit", async e => {
    e.preventDefault();
    const fileImg = await readFileAsDataURL(document.getElementById("polaroidFile"));
    const img = fileImg || document.getElementById("polaroidUrl").value.trim() || "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=600&q=80";
    if (!state.scrapbook[state.activeScrapbookDate]) state.scrapbook[state.activeScrapbookDate] = [];
    state.scrapbook[state.activeScrapbookDate].push({
      type: "polaroid",
      caption: document.getElementById("polaroidCaption").value.trim(),
      image: img,
      author: `${state.currentUser.name} (${state.currentUser.batch})`
    });
    saveState();
    e.target.reset();
    e.target.classList.add("hidden");
    renderWhiteboardItems();
    renderCalendar();
  });

  document.getElementById("addEssayForm").addEventListener("submit", e => {
    e.preventDefault();
    if (!state.scrapbook[state.activeScrapbookDate]) state.scrapbook[state.activeScrapbookDate] = [];
    state.scrapbook[state.activeScrapbookDate].push({
      type: "essay",
      title: document.getElementById("essayTitle").value.trim(),
      body: document.getElementById("essayBody").value.trim(),
      author: `${state.currentUser.name} (${state.currentUser.batch})`
    });
    saveState();
    e.target.reset();
    e.target.classList.add("hidden");
    renderWhiteboardItems();
    renderCalendar();
  });

  document.getElementById("addVideoForm").addEventListener("submit", e => {
    e.preventDefault();
    if (!state.scrapbook[state.activeScrapbookDate]) state.scrapbook[state.activeScrapbookDate] = [];
    state.scrapbook[state.activeScrapbookDate].push({
      type: "video",
      title: document.getElementById("videoTitle").value.trim(),
      url: document.getElementById("videoUrl").value.trim(),
      author: `${state.currentUser.name} (${state.currentUser.batch})`
    });
    saveState();
    e.target.reset();
    e.target.classList.add("hidden");
    renderWhiteboardItems();
    renderCalendar();
  });

  // ==================== WILDLIFE PHOTOGRAPHY GALLERY ====================
  function renderWildlifeGallery() {
    const grid = document.getElementById("wildlifeGalleryGrid");
    grid.innerHTML = state.gallery.map(item => `
      <div class="gallery-item">
        <img src="${item.image}" alt="${item.title}" />
        <div class="gallery-item-caption">
          <strong>${item.title}</strong>
          <div style="font-size:0.72rem; color:#9ea89f;">${item.location} &bull; By ${item.author}</div>
        </div>
      </div>
    `).join("");
  }

  ["openGalleryCornerBtn", "calendarGalleryShortcutBtn", "homeGalleryBtn"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", () => {
      renderWildlifeGallery();
      openModal("galleryModal");
    });
  });

  document.getElementById("openUploadPhotoBtn").addEventListener("click", () => {
    if (!state.currentUser) {
      alert("Only MIZT members can upload wildlife photographs. Everyone else can view freely!");
      openModal("authModal");
      return;
    }
    document.getElementById("uploadPhotoForm").classList.toggle("hidden");
  });

  document.getElementById("uploadPhotoForm").addEventListener("submit", async e => {
    e.preventDefault();
    const fileImg = await readFileAsDataURL(document.getElementById("photoFile"));
    const img = fileImg || document.getElementById("photoUrl").value.trim();
    if (!img) return alert("Please select a photo or paste an image URL.");
    state.gallery.unshift({
      title: document.getElementById("photoTitle").value.trim(),
      location: document.getElementById("photoLocation").value.trim(),
      author: `${state.currentUser.name} (${state.currentUser.batch})`,
      image: img
    });
    saveState();
    e.target.reset();
    e.target.classList.add("hidden");
    renderWildlifeGallery();
  });

  // ==================== RESEARCH PAPERS ====================
  function renderResearch() {
    const grid = document.getElementById("researchGrid");
    grid.innerHTML = state.research.map(r => `
      <div class="research-card">
        <span class="species-tag">${r.domain} &bull; ${r.date}</span>
        <h3 style="font-family:var(--font-serif); font-size:1.4rem; margin:6px 0;">${r.title}</h3>
        <p style="font-size:0.8rem; color:var(--accent-sand); margin-bottom:10px;">Authors: ${r.author}</p>
        <p style="font-size:0.86rem; color:var(--text-muted);">${r.abstract}</p>
      </div>
    `).join("");
  }

  document.getElementById("openUploadResearchBtn").addEventListener("click", () => {
    if (!state.currentUser) {
      alert("Only logged-in MIZT members can upload research papers.");
      openModal("authModal");
      return;
    }
    openModal("uploadResearchModal");
  });

  document.getElementById("uploadResearchForm").addEventListener("submit", e => {
    e.preventDefault();
    state.research.unshift({
      title: document.getElementById("resTitle").value.trim(),
      domain: document.getElementById("resDomain").value.trim(),
      abstract: document.getElementById("resAbstract").value.trim(),
      author: `${state.currentUser.name} (${state.currentUser.batch})`,
      date: "December 2026"
    });
    saveState();
    e.target.reset();
    closeModal("uploadResearchModal");
    renderResearch();
  });

  // ==================== MAGAZINE & FLIPBOOK READER ====================
  function renderMagazineShelf() {
    const shelf = document.getElementById("magazineShelf");
    shelf.innerHTML = state.magazines.map(mag => `
      <div class="mag-card" data-mag-id="${mag.id}">
        <div class="mag-cover">
          <span class="section-index">MIZT PUBLICATION</span>
          <h3>${mag.title}</h3>
          <p style="font-size:0.8rem; color:var(--accent-sand);">${mag.subtitle}</p>
        </div>
        <div class="mag-info">
          <span>${mag.pages.length} Pages</span>
          <span style="color:var(--accent-gold);">Open Flipbook &rarr;</span>
        </div>
      </div>
    `).join("");

    shelf.querySelectorAll("[data-mag-id]").forEach(card => {
      card.addEventListener("click", () => openFlipbook(card.dataset.magId));
    });
  }

  function openFlipbook(magId) {
    const mag = state.magazines.find(m => m.id === magId);
    if (!mag) return;
    state.activeMagazine = mag;
    state.flipPageIdx = 0;
    document.getElementById("flipbookTitle").textContent = mag.title;
    renderFlipbookSpread();
    openModal("flipbookModal");
  }

  function renderPageSlot(pageObj, pageNumber) {
    if (!pageObj) {
      return `<div style="margin:auto; color:#888; font-style:italic;">End of Issue</div>`;
    }
    if (pageObj.dataUrl) {
      return `
        <img src="${pageObj.dataUrl}" alt="Page ${pageNumber}" />
        <div style="text-align:center; font-size:0.75rem; color:#666;">Page ${pageNumber}</div>
      `;
    }
    return `
      <div>
        <span style="font-size:0.7rem; letter-spacing:0.15em; color:#6b705c;">MIZT MAGAZINE</span>
        <h3 style="font-family:var(--font-serif); font-size:1.7rem; margin:8px 0 12px;">${pageObj.heading}</h3>
        ${pageObj.image ? `<img src="${pageObj.image}" style="width:100%; height:180px; object-fit:cover; border-radius:6px; margin-bottom:12px;" />` : ""}
        <p style="font-size:0.88rem; line-height:1.6; color:#2b2d2b;">${pageObj.body}</p>
      </div>
      <div style="text-align:right; font-size:0.75rem; color:#666;">Page ${pageNumber}</div>
    `;
  }

  function renderFlipbookSpread() {
    const mag = state.activeMagazine;
    if (!mag) return;
    document.getElementById("leftPageSlot").innerHTML = renderPageSlot(mag.pages[state.flipPageIdx], state.flipPageIdx + 1);
    document.getElementById("rightPageSlot").innerHTML = renderPageSlot(mag.pages[state.flipPageIdx + 1], state.flipPageIdx + 2);
    document.getElementById("flipPageIndicator").textContent =
      `Pages ${state.flipPageIdx + 1} - ${Math.min(state.flipPageIdx + 2, mag.pages.length)} of ${mag.pages.length}`;
  }

  document.getElementById("flipNextBtn").addEventListener("click", () => {
    if (!state.activeMagazine) return;
    if (state.flipPageIdx + 2 < state.activeMagazine.pages.length) {
      state.flipPageIdx += 2;
      renderFlipbookSpread();
    }
  });

  document.getElementById("flipPrevBtn").addEventListener("click", () => {
    if (!state.activeMagazine) return;
    if (state.flipPageIdx - 2 >= 0) {
      state.flipPageIdx -= 2;
      renderFlipbookSpread();
    }
  });

  // ==================== MINI GAMES: SIGNAL HUNT & TAXON MATCH ====================
  const SIGNAL_BANK = [
    { name: "Barn Owl (Tyto alba)", freq: 1100, type: "sawtooth", hint: "High raspy nocturnal screech" },
    { name: "Malabar Tree Frog", freq: 520, type: "triangle", hint: "Rapid melodic amphibian trill" },
    { name: "Asiatic Lion", freq: 135, type: "sawtooth", hint: "Deep low-frequency territorial roar" },
    { name: "Humpback Whale", freq: 310, type: "sine", hint: "Resonant underwater harmonic call" }
  ];
  let currentSignal = SIGNAL_BANK[0];
  let signalScore = 0;
  let signalStreak = 0;

  function setupSignalRound() {
    currentSignal = SIGNAL_BANK[Math.floor(Math.random() * SIGNAL_BANK.length)];
    const opts = document.getElementById("signalOptions");
    opts.innerHTML = SIGNAL_BANK.map(item => `
      <button class="option-btn" data-guess="${item.name}">${item.name}</button>
    `).join("");

    opts.querySelectorAll("[data-guess]").forEach(btn => {
      btn.addEventListener("click", () => {
        const guess = btn.dataset.guess;
        if (guess === currentSignal.name) {
          signalScore += 10;
          signalStreak++;
          document.getElementById("signalStatus").textContent = `Correct! Identified ${currentSignal.name}.`;
        } else {
          signalStreak = 0;
          document.getElementById("signalStatus").textContent = `Missed! That signal belonged to ${currentSignal.name}.`;
        }
        document.getElementById("signalScore").textContent = signalScore;
        document.getElementById("signalStreak").textContent = signalStreak;
        setupSignalRound();
      });
    });
  }

  document.getElementById("playSignalBtn").addEventListener("click", () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = currentSignal.type;
      osc.frequency.setValueAtTime(currentSignal.freq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(currentSignal.freq * 0.72, ctx.currentTime + 0.9);
      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.95);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 1);
    } catch (e) {}

    const vis = document.getElementById("signalVisualizer");
    vis.classList.add("playing");
    document.getElementById("signalStatus").textContent = `Signal Hint: ${currentSignal.hint}`;
    setTimeout(() => vis.classList.remove("playing"), 1000);
  });

  function setupTaxonQuiz() {
    const sample = state.species[Math.floor(Math.random() * state.species.length)];
    document.getElementById("taxonQuestionText").textContent = sample.scientificName;
    const choices = ["Animalia — Mammalia", "Animalia — Reptilia", "Fungi — Agaricomycetes", "Plantae — Magnoliopsida", "Protista — Phaeophyceae", "Monera — Cyanophyceae"];
    const correct = `${sample.kingdom} — ${sample.className}`;
    if (!choices.includes(correct)) choices[0] = correct;

    const opts = document.getElementById("taxonOptions");
    opts.innerHTML = choices.slice(0, 4).map(c => `
      <button class="option-btn" data-taxon-choice="${c}">${c}</button>
    `).join("");

    opts.querySelectorAll("[data-taxon-choice]").forEach(btn => {
      btn.addEventListener("click", () => {
        const picked = btn.dataset.taxonChoice;
        document.getElementById("taxonFeedback").textContent = picked === correct
          ? `Spot on! ${correct}.`
          : `Not quite — it belongs to ${correct}.`;
        setTimeout(setupTaxonQuiz, 1200);
      });
    });
  }

  // ==================== SECRET ADMIN PORTAL (Double-Click MIZT Logo) ====================
  document.getElementById("miztLogo").addEventListener("dblclick", () => {
    openModal("adminModal");
  });

  document.getElementById("adminUnlockBtn").addEventListener("click", () => {
    const code = document.getElementById("adminPassInput").value.trim();
    if (code === "mizt2026" || code === "s1zoo") {
      document.getElementById("adminLockScreen").classList.add("hidden");
      document.getElementById("adminDashboard").classList.remove("hidden");
      renderAdminDashboard();
    } else {
      alert("Incorrect secret code. Try mizt2026");
    }
  });

  document.querySelectorAll(".admin-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".admin-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      const target = tab.dataset.atab;
      document.querySelectorAll(".admin-tab-content").forEach(c => c.classList.add("hidden"));
      document.getElementById(`atab-${target}`).classList.remove("hidden");
    });
  });

  function renderAdminDashboard() {
    document.getElementById("propCountBadge").textContent = state.proposals.length;

    const propList = document.getElementById("adminProposalsList");
    propList.innerHTML = state.proposals.length === 0
      ? `<p class="editorial-copy">No pending species proposals.</p>`
      : state.proposals.map((p, idx) => `
        <div class="admin-item-card">
          <div>
            <strong>${p.commonName}</strong> (<em>${p.scientificName}</em>) &bull; ${p.kingdom}
            <div style="font-size:0.78rem; color:#9ea89f;">Proposed by ${p.recordedBy}</div>
          </div>
          <div style="display:flex; gap:8px;">
            <button class="pill-btn" data-approve-idx="${idx}">Approve &amp; Publish</button>
            <button class="pill-btn-outline" data-reject-idx="${idx}">Reject</button>
          </div>
        </div>
      `).join("");

    propList.querySelectorAll("[data-approve-idx]").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.approveIdx);
        const item = state.proposals.splice(idx, 1)[0];
        item.id = "sp-" + Date.now();
        state.species.unshift(item);
        saveState();
        populatePhylumDropdown();
        renderSpeciesGrid();
        renderAdminDashboard();
      });
    });

    propList.querySelectorAll("[data-reject-idx]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.proposals.splice(Number(btn.dataset.rejectIdx), 1);
        saveState();
        renderAdminDashboard();
      });
    });

    const spList = document.getElementById("adminSpeciesList");
    spList.innerHTML = state.species.map((s, idx) => `
      <div class="admin-item-card">
        <div>
          <strong>${s.commonName}</strong> (<em>${s.scientificName}</em>) &bull; ${s.kingdom}
        </div>
        <div style="display:flex; gap:8px;">
          <button class="pill-btn-outline" data-edit-sp="${idx}">Change Photo</button>
          <button class="pill-btn-outline" data-del-sp="${idx}">Delete</button>
        </div>
      </div>
    `).join("");

    spList.querySelectorAll("[data-edit-sp]").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.editSp);
        const newUrl = prompt("Paste new image URL for " + state.species[idx].commonName + ":", state.species[idx].image);
        if (newUrl && newUrl.trim()) {
          state.species[idx].image = newUrl.trim();
          saveState();
          renderSpeciesGrid();
          renderAdminDashboard();
        }
      });
    });

    spList.querySelectorAll("[data-del-sp]").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.delSp);
        if (confirm("Remove this species from the 5 Kingdoms archive?")) {
          state.species.splice(idx, 1);
          saveState();
          renderSpeciesGrid();
          renderAdminDashboard();
        }
      });
    });

    const batchOrder = ["Sem 1", "Sem 2", "Sem 3", "Sem 4", "Sem 5", "Sem 6", "PG 1st Year", "PG 2nd Year", "Alumni"];
    const groupedHtml = batchOrder.map(batch => {
      const group = state.members.filter(m => m.batch === batch);
      if (group.length === 0) return "";
      return `
        <div class="admin-item-card" style="flex-direction:column; align-items:flex-start;">
          <strong style="color:var(--accent-gold);">${batch} (${group.length})</strong>
          <ul class="clean-list" style="margin-top:6px;">
            ${group.map(m => `<li>${m.name} (@${m.username}) — ${m.email} [${m.college}, ${m.year}]</li>`).join("")}
          </ul>
        </div>
      `;
    }).join("");
    document.getElementById("adminMembersGrouped").innerHTML = groupedHtml || "<p>No registered members yet.</p>";
  }

  // Admin Magazine PDF Upload -> Converts PDF Pages into Flipbook Pages via PDF.js
  document.getElementById("adminUploadMagForm").addEventListener("submit", async e => {
    e.preventDefault();
    const title = document.getElementById("magTitleInput").value.trim();
    const subtitle = document.getElementById("magSubtitleInput").value.trim();
    const file = document.getElementById("magPdfInput").files[0];
    if (!file) return;

    try {
      const arrayBuffer = await file.arrayBuffer();
      if (window.pdfjsLib) {
        pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        const renderedPages = [];

        for (let pageNum = 1; pageNum <= Math.min(pdf.numPages, 16); pageNum++) {
          const page = await pdf.getPage(pageNum);
          const viewport = page.getViewport({ scale: 1.2 });
          const canvas = document.createElement("canvas");
          const ctx = canvas.getContext("2d");
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          await page.render({ canvasContext: ctx, viewport }).promise;
          renderedPages.push({ dataUrl: canvas.toDataURL("image/jpeg", 0.85) });
        }

        state.magazines.unshift({
          id: "mag-" + Date.now(),
          title,
          subtitle,
          pages: renderedPages
        });
        saveState();
        renderMagazineShelf();
        e.target.reset();
        alert(`Magazine "${title}" published with ${renderedPages.length} flipbook pages!`);
      } else {
        alert("PDF engine is still loading—please check internet connection and try again.");
      }
    } catch (err) {
      alert("Could not parse PDF pages. Please ensure a valid PDF file is selected.");
    }
  });

  // ==================== INBUILT MIZT BIO-AI ASSISTANT ====================
  document.getElementById("toggleAiChatBtn").addEventListener("click", () => {
    document.getElementById("aiChatPanel").classList.toggle("hidden");
  });
  document.getElementById("closeAiChatBtn").addEventListener("click", () => {
    document.getElementById("aiChatPanel").classList.add("hidden");
  });

  function generateBotReply(query) {
    const q = query.toLowerCase();
    const matchedSpecies = state.species.find(s =>
      q.includes(s.commonName.toLowerCase()) ||
      q.includes(s.scientificName.toLowerCase()) ||
      q.includes(s.genus.toLowerCase())
    );

    if (matchedSpecies) {
      return `<strong>${matchedSpecies.commonName}</strong> (<em>${matchedSpecies.scientificName}</em>) belongs to Kingdom <strong>${matchedSpecies.kingdom}</strong>, Phylum <strong>${matchedSpecies.phylum}</strong>, Class <strong>${matchedSpecies.className}</strong>.<br>&bull; ${matchedSpecies.bullets[0]}`;
    }
    if (q.includes("kingdom") || q.includes("classification") || q.includes("taxonomy")) {
      return `Our 5 Kingdoms archive currently holds <strong>${state.species.length}</strong> documented organisms across Animalia, Plantae, Fungi, Protista, and Monera—classified from Kingdom down to Sub-species.`;
    }
    if (q.includes("magazine") || q.includes("flipbook")) {
      return `Open the <strong>Magazine</strong> tab to browse published issues. Clicking any cover launches our interactive two-page flipbook reader.`;
    }
    if (q.includes("calendar") || q.includes("polaroid") || q.includes("scrapbook")) {
      return `In <strong>Calendar &amp; Scrapbook</strong>, click any date to open a clean whiteboard where members pin Polaroid photos, write day essays, or embed videos. Wildlife photography is in the top-right <strong>Gallery</strong> button.`;
    }
    if (q.includes("admin")) {
      return `Double-click the <strong>MIZT</strong> paw logo in the top-left corner and enter <code>mizt2026</code> to open the Admin Portal.`;
    }
    return `I can look up any organism in our 5 Kingdoms database (try asking about <em>Asiatic Lion</em>, <em>Green Sea Turtle</em>, <em>Neelakurinji</em>, or <em>Barn Owl</em>), explain taxonomic ranks, or guide you to the Flipbook Magazine and Calendar Scrapbook!`;
  }

  document.getElementById("aiChatForm").addEventListener("submit", e => {
    e.preventDefault();
    const input = document.getElementById("aiUserInput");
    const text = input.value.trim();
    if (!text) return;

    const msgBox = document.getElementById("aiMessages");
    msgBox.innerHTML += `<div class="ai-msg user">${text}</div>`;
    input.value = "";

    setTimeout(() => {
      msgBox.innerHTML += `<div class="ai-msg bot">${generateBotReply(text)}</div>`;
      msgBox.scrollTop = msgBox.scrollHeight;
    }, 220);
  });

  // ==================== INITIALIZE APPLICATION ====================
  updateAuthUI();
  populatePhylumDropdown();
  renderSpeciesGrid();
  renderCalendar();
  renderResearch();
  renderMagazineShelf();
  setupSignalRound();
  setupTaxonQuiz();
});
