(() => {
  const DB_NAME = "educopy_track_b_db";
  const DB_STORE = "pdfs";
  const STATE_KEY = "educopy_last_selection_v1";
  const LESSONS_KEY = "educopy_custom_lessons_v1";
  const NOTE_PREFIX = "educopy_note_v1::";
  const URL_PREFIX = "educopy_url_v1::";
  const OVERLAY_PREFIX = "educopy_overlay_v1::";

  // Elements
  const appEl = document.getElementById("app");
  const workspaceEl = document.getElementById("workspace");
  const yearSelect = document.getElementById("yearSelect");
  const classSelect = document.getElementById("classSelect");
  const bookSelect = document.getElementById("bookSelect");
  const lessonSelect = document.getElementById("lessonSelect");
  const addLessonBtn = document.getElementById("addLessonBtn");
  const libraryBtn = document.getElementById("libraryBtn");
  const libraryCount = document.getElementById("libraryCount");
  const libraryPopover = document.getElementById("libraryPopover");
  const libraryChips = document.getElementById("libraryChips");
  const libFilterClass = document.getElementById("libFilterClass");
  const libFilterAll = document.getElementById("libFilterAll");
  const notesLinksBtn = document.getElementById("notesLinksBtn");
  const notesLinksPopover = document.getElementById("notesLinksPopover");
  const notesLinksChips = document.getElementById("notesLinksChips");
  const cardLibraryChips = document.getElementById("cardLibraryChips");
  const focusBtn = document.getElementById("focusBtn");
  let libraryShowAll = false;
  const exitFocusBtn = document.getElementById("exitFocusBtn");
  const selectionSummary = document.getElementById("selectionSummary");

  const bookPaneTitle = document.getElementById("bookPaneTitle");
  const pdfInput = document.getElementById("pdfInput");
  const openPdfBtn = document.getElementById("openPdfBtn");
  const openPdfCardBtn = document.getElementById("openPdfCardBtn");
  const drawOverlayBtn = document.getElementById("drawOverlayBtn");
  const clearOverlayBtn = document.getElementById("clearOverlayBtn");
  const removePdfBtn = document.getElementById("removePdfBtn");
  const pdfFrame = document.getElementById("pdfFrame");
  const emptyBook = document.getElementById("emptyBook");
  const bookMeta = document.getElementById("bookMeta");
  const bookTitle = document.getElementById("bookTitle");
  const bookNe = document.getElementById("bookNe");
  const portalLinks = document.getElementById("portalLinks");
  const urlForm = document.getElementById("urlForm");
  const pdfUrlInput = document.getElementById("pdfUrlInput");
  const overlayCanvas = document.getElementById("overlayCanvas");
  const overlayCtx = overlayCanvas.getContext("2d");

  const notesPaneTitle = document.getElementById("notesPaneTitle");
  const notesStage = document.getElementById("notesStage");
  const notesCanvas = document.getElementById("notesCanvas");
  const notesCtx = notesCanvas.getContext("2d");
  const penToolBtn = document.getElementById("penToolBtn");
  const eraserToolBtn = document.getElementById("eraserToolBtn");
  const paperSelect = document.getElementById("paperSelect");
  const stylusOnlyBtn = document.getElementById("stylusOnlyBtn");
  const undoBtn = document.getElementById("undoBtn");
  const clearNoteBtn = document.getElementById("clearNoteBtn");
  const exportPngBtn = document.getElementById("exportPngBtn");
  const prevPageBtn = document.getElementById("prevPageBtn");
  const nextPageBtn = document.getElementById("nextPageBtn");
  const addPageBtn = document.getElementById("addPageBtn");
  const pageIndicator = document.getElementById("pageIndicator");
  const saveStatus = document.getElementById("saveStatus");

  // State
  let current = {
    year: window.ACADEMIC_YEARS[0],
    cls: "10",
    bookId: "science",
    lesson: "Unit 1",
    page: 1
  };
  let currentObjectUrl = null;
  let tool = "pen";
  let inkColor = "#1f1b16";
  let paperStyle = "lined";
  let stylusOnly = false;
  let overlayDrawing = false;

  // Stroke data saved in normalized [0..1] coordinates so resizing works cleanly
  let noteStrokes = [];
  let overlayStrokes = [];
  let activeStroke = null;
  let activeTarget = null; // "notes" | "overlay"

  // IndexedDB helpers for offline PDFs
  function openDb() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.objectStoreNames.contains(DB_STORE)) {
          req.createObjectStore(DB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function dbPutPdf(key, blob, name) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(DB_STORE, "readwrite");
      tx.objectStore(DB_STORE).put({ blob, name, savedAt: Date.now() }, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function dbGetPdf(key) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(DB_STORE, "readonly");
      const req = tx.objectStore(DB_STORE).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  }

  async function dbDeletePdf(key) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(DB_STORE, "readwrite");
      tx.objectStore(DB_STORE).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function dbListKeys() {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(DB_STORE, "readonly");
      const req = tx.objectStore(DB_STORE).getAllKeys();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  // Key builders
  function bookKey() {
    return `${current.year}|${current.cls}|${current.bookId}`;
  }
  function lessonKey() {
    return `${bookKey()}|${current.lesson}`;
  }
  function noteKey(page = current.page) {
    return `${NOTE_PREFIX}${lessonKey()}|p${page}`;
  }
  function metaPagesKey() {
    return `${NOTE_PREFIX}${lessonKey()}|pages`;
  }
  function overlayKey() {
    return `${OVERLAY_PREFIX}${lessonKey()}`;
  }

  function getSelectedBook() {
    const list = window.BOOK_CATALOG[current.cls] || [];
    return list.find((b) => b.id === current.bookId) || list[0];
  }

  function getCustomLessons() {
    try {
      const all = JSON.parse(localStorage.getItem(LESSONS_KEY) || "{}");
      return all[bookKey()] || [];
    } catch {
      return [];
    }
  }

  function saveCustomLesson(name) {
    const all = JSON.parse(localStorage.getItem(LESSONS_KEY) || "{}");
    const list = all[bookKey()] || [];
    if (!list.includes(name)) {
      list.push(name);
      all[bookKey()] = list;
      localStorage.setItem(LESSONS_KEY, JSON.stringify(all));
    }
  }

  function getPageCount() {
    const n = parseInt(localStorage.getItem(metaPagesKey()) || "1", 10);
    return Number.isFinite(n) && n >= 1 ? n : 1;
  }

  function setPageCount(n) {
    localStorage.setItem(metaPagesKey(), String(Math.max(1, n)));
  }

  function markSaved(label = "Saved offline") {
    const t = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    saveStatus.innerHTML = `<span class="status-dot"></span>${label} · ${t}`;
  }

  function saveSelection() {
    localStorage.setItem(STATE_KEY, JSON.stringify(current));
  }

  function loadSelection() {
    try {
      const s = JSON.parse(localStorage.getItem(STATE_KEY) || "null");
      if (s && window.ACADEMIC_YEARS.includes(s.year) && window.BOOK_CATALOG[s.cls]) {
        current = s;
      }
    } catch {
      // ignore corrupt storage
    }
  }

  // Dropdown population
  function populateYears() {
    yearSelect.innerHTML = window.ACADEMIC_YEARS
      .map((y) => `<option value="${y}">${y}</option>`)
      .join("");
    yearSelect.value = current.year;
  }

  function populateClasses() {
    classSelect.innerHTML = Object.keys(window.BOOK_CATALOG)
      .sort((a, b) => Number(a) - Number(b))
      .map((c) => `<option value="${c}">Class ${c}</option>`)
      .join("");
    classSelect.value = current.cls;
  }

  function populateBooks() {
    const list = window.BOOK_CATALOG[current.cls] || [];
    bookSelect.innerHTML = list
      .map((b) => `<option value="${b.id}">${b.name} (${b.medium})</option>`)
      .join("");
    if (!list.some((b) => b.id === current.bookId)) {
      current.bookId = list[0].id;
    }
    bookSelect.value = current.bookId;
  }

  function populateLessons() {
    const book = getSelectedBook();
    const lessons = [...(book.units || []), ...getCustomLessons()];
    lessonSelect.innerHTML = lessons
      .map((l) => `<option value="${l.replace(/"/g, "&quot;")}">${l}</option>`)
      .join("");
    if (!lessons.includes(current.lesson)) {
      current.lesson = lessons[0] || "Unit 1";
    }
    lessonSelect.value = current.lesson;
  }

  function renderPortals() {
    const portals = window.getGradePortals
      ? window.getGradePortals(current.cls)
      : [];
    portalLinks.innerHTML = portals.map(
      (p) => `
        <a class="portal-card" href="${p.url}" target="_blank" rel="noopener noreferrer">
          <span class="portal-card-name">${p.name}</span>
          <span class="portal-card-sub">${p.sub}</span>
        </a>
      `
    ).join("");
  }

  async function getAvailableBooks() {
    const items = [];
    const seen = new Set();

    // 1. User-imported PDFs saved in IndexedDB
    try {
      const keys = await dbListKeys();
      for (const k of keys) {
        const [year, cls, bookId] = String(k).split("|");
        const book = (window.BOOK_CATALOG[cls] || []).find((b) => b.id === bookId);
        if (book) {
          seen.add(`${cls}|${bookId}`);
          items.push({
            year,
            cls,
            bookId,
            label: `Class ${cls} · ${book.name}`,
            badge: "Added"
          });
        }
      }
    } catch {
      // ignore IndexedDB errors
    }

    // 2. Bundled offline books shipped in books/
    for (const [cls, list] of Object.entries(window.BOOK_CATALOG)) {
      for (const book of list) {
        if (book.localPdf && !seen.has(`${cls}|${book.id}`)) {
          seen.add(`${cls}|${book.id}`);
          items.push({
            year: current.year,
            cls,
            bookId: book.id,
            label: `Class ${cls} · ${book.name}`,
            badge: "Offline"
          });
        }
      }
    }
    return items;
  }

  function renderNotesPortals() {
    if (!notesLinksChips) return;
    notesLinksChips.innerHTML = (window.NOTES_PORTALS || [])
      .map(
        (n) => `
          <a class="pop-item" href="${n.url}" target="_blank" rel="noopener noreferrer">
            <span class="pop-link-text">
              <span class="pop-link-title">${n.name}</span>
              <span class="pop-link-desc">${n.sub}</span>
            </span>
          </a>`
      )
      .join("");
  }

  function closePopovers() {
    libraryPopover.classList.add("hidden");
    notesLinksPopover.classList.add("hidden");
    libraryBtn.classList.remove("active");
    notesLinksBtn.classList.remove("active");
    libraryBtn.setAttribute("aria-expanded", "false");
    notesLinksBtn.setAttribute("aria-expanded", "false");
  }

  async function renderDownloadedLibrary() {
    const items = await getAvailableBooks();
    if (libraryCount) libraryCount.textContent = String(items.length);
    const filtered = libraryShowAll ? items : items.filter((it) => it.cls === current.cls);

    const bind = (container, selector) => {
      container.querySelectorAll(selector).forEach((el) => {
        el.addEventListener("click", () => {
          current.year = el.dataset.year;
          current.cls = el.dataset.cls;
          current.bookId = el.dataset.book;
          current.page = 1;
          yearSelect.value = current.year;
          classSelect.value = current.cls;
          populateBooks();
          populateLessons();
          closePopovers();
          refreshAll();
        });
      });
    };

    if (!filtered.length) {
      libraryChips.innerHTML = `<div class="empty-note">No offline PDFs for Class ${current.cls} yet. Switch to All or load a PDF.</div>`;
    } else {
      libraryChips.innerHTML = filtered
        .map((it) => {
          const isActive = it.cls === current.cls && it.bookId === current.bookId;
          const cleanName = it.label.replace(/^Class \d+ · /, "");
          return `<button type="button" class="pop-item ${isActive ? "active" : ""}" data-year="${it.year}" data-cls="${it.cls}" data-book="${it.bookId}"><span>${cleanName}</span><span class="pop-item-sub">Class ${it.cls}</span></button>`;
        })
        .join("");
      bind(libraryChips, ".pop-item");
    }

    if (cardLibraryChips) {
      const classOnly = items.filter((it) => it.cls === current.cls);
      const cardList = classOnly.length ? classOnly.slice(0, 6) : items.slice(0, 4);
      cardLibraryChips.innerHTML = cardList
        .map((it) => {
          const cleanName = it.label.replace(/^Class \d+ · /, "");
          return `<button type="button" class="book-chip" data-year="${it.year}" data-cls="${it.cls}" data-book="${it.bookId}">${classOnly.length ? "" : `C${it.cls} · `}${cleanName}</button>`;
        })
        .join("");
      bind(cardLibraryChips, ".book-chip");
    }
  }

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function updateHeaders() {
    const book = getSelectedBook();
    bookMeta.textContent = `${current.year} · Class ${current.cls} · ${book.medium}`;
    bookTitle.textContent = book.name;
    bookNe.textContent = book.ne || "";
    bookPaneTitle.textContent = `${book.name} — ${current.lesson}`;
    notesPaneTitle.textContent = "My copy";
    selectionSummary.textContent = `${current.year} · Class ${current.cls} · ${book.name} · ${current.lesson}`;
    const total = getPageCount();
    pageIndicator.textContent = `Page ${pad2(current.page)} / ${pad2(total)}`;
    prevPageBtn.disabled = current.page <= 1;
    nextPageBtn.disabled = current.page >= total;
  }

  // Book Loading
  async function loadBookView() {
    if (currentObjectUrl) {
      URL.revokeObjectURL(currentObjectUrl);
      currentObjectUrl = null;
    }
    const key = bookKey();
    let pdfRecord = null;
    try {
      pdfRecord = await dbGetPdf(key);
    } catch {
      pdfRecord = null;
    }

    const savedUrl = localStorage.getItem(`${URL_PREFIX}${key}`);
    const book = getSelectedBook();

    if (pdfRecord && pdfRecord.blob) {
      currentObjectUrl = URL.createObjectURL(pdfRecord.blob);
      pdfFrame.src = currentObjectUrl;
      pdfFrame.classList.add("visible");
      emptyBook.classList.add("hidden");
      drawOverlayBtn.classList.remove("hidden");
      clearOverlayBtn.classList.remove("hidden");
      removePdfBtn.classList.remove("hidden");
      bookPaneTitle.textContent = `${pdfRecord.name} — ${current.lesson}`;
    } else if (savedUrl) {
      pdfFrame.src = savedUrl;
      pdfFrame.classList.add("visible");
      emptyBook.classList.add("hidden");
      drawOverlayBtn.classList.remove("hidden");
      clearOverlayBtn.classList.remove("hidden");
      removePdfBtn.classList.remove("hidden");
    } else if (book && book.localPdf) {
      pdfFrame.src = `${book.localPdf}#view=FitH`;
      pdfFrame.classList.add("visible");
      emptyBook.classList.add("hidden");
      drawOverlayBtn.classList.remove("hidden");
      clearOverlayBtn.classList.remove("hidden");
      removePdfBtn.classList.add("hidden");
      bookPaneTitle.textContent = `${book.name} — ${current.lesson}`;
    } else {
      pdfFrame.removeAttribute("src");
      pdfFrame.classList.remove("visible");
      emptyBook.classList.remove("hidden");
      drawOverlayBtn.classList.add("hidden");
      clearOverlayBtn.classList.add("hidden");
      removePdfBtn.classList.add("hidden");
      setOverlayDrawing(false);
    }

    loadOverlayStrokes();
    resizeCanvases();
  }

  function setOverlayDrawing(enabled) {
    overlayDrawing = enabled;
    overlayCanvas.classList.toggle("drawing", enabled);
    drawOverlayBtn.classList.toggle("active", enabled);
    const label = drawOverlayBtn.querySelector("span");
    if (label) label.textContent = enabled ? "Annotating" : "Annotate";
  }

  // Canvas helpers
  function resizeCanvasToParent(canvas, ctx) {
    const rect = canvas.parentElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawPaperBackground(ctx, w, h) {
    ctx.fillStyle = "#fdfbf7";
    ctx.fillRect(0, 0, w, h);

    if (paperStyle === "lined") {
      const gap = 32;
      ctx.strokeStyle = "#d5deea";
      ctx.lineWidth = 1;
      for (let y = gap * 2; y < h; y += gap) {
        ctx.beginPath();
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(w, y + 0.5);
        ctx.stroke();
      }
      // Signature Nepali exercise-copy header double rule + red margin
      ctx.strokeStyle = "#cf8a82";
      ctx.beginPath();
      ctx.moveTo(0, 44.5);
      ctx.lineTo(w, 44.5);
      ctx.moveTo(0, 48.5);
      ctx.lineTo(w, 48.5);
      ctx.moveTo(44.5, 0);
      ctx.lineTo(44.5, h);
      ctx.stroke();
      ctx.fillStyle = "#756c60";
      ctx.font = "11px 'IBM Plex Mono', ui-monospace, monospace";
      ctx.fillText(`Class ${current.cls} · ${current.lesson}`, 56, 30);
      ctx.textAlign = "right";
      ctx.fillText(`P. ${pad2(current.page)}`, w - 16, 30);
      ctx.textAlign = "left";
    } else if (paperStyle === "grid") {
      const gap = 24;
      ctx.strokeStyle = "#e6e0d5";
      ctx.lineWidth = 1;
      for (let x = gap; x < w; x += gap) {
        ctx.beginPath();
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, h);
        ctx.stroke();
      }
      for (let y = gap; y < h; y += gap) {
        ctx.beginPath();
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(w, y + 0.5);
        ctx.stroke();
      }
    }
  }

  function drawStrokes(ctx, w, h, strokes) {
    for (const s of strokes) {
      if (!s.pts || s.pts.length < 1) continue;
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      if (s.tool === "eraser") {
        ctx.strokeStyle = "#ffffff";
        ctx.globalCompositeOperation = s.overlay ? "destination-out" : "source-over";
        ctx.lineWidth = s.width || 18;
      } else {
        ctx.strokeStyle = s.color || "#1f1b16";
        ctx.globalCompositeOperation = "source-over";
        ctx.lineWidth = s.width || 2.2;
      }
      ctx.beginPath();
      const first = s.pts[0];
      ctx.moveTo(first.x * w, first.y * h);
      if (s.pts.length === 1) {
        ctx.lineTo(first.x * w + 0.5, first.y * h + 0.5);
      } else {
        for (let i = 1; i < s.pts.length; i++) {
          ctx.lineTo(s.pts[i].x * w, s.pts[i].y * h);
        }
      }
      ctx.stroke();
      ctx.restore();
    }
  }

  function renderNotes() {
    const rect = notesCanvas.parentElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    drawPaperBackground(notesCtx, rect.width, rect.height);
    drawStrokes(notesCtx, rect.width, rect.height, noteStrokes);
  }

  function renderOverlay() {
    const rect = overlayCanvas.parentElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    overlayCtx.clearRect(0, 0, rect.width, rect.height);
    drawStrokes(overlayCtx, rect.width, rect.height, overlayStrokes);
  }

  function resizeCanvases() {
    resizeCanvasToParent(notesCanvas, notesCtx);
    resizeCanvasToParent(overlayCanvas, overlayCtx);
    renderNotes();
    renderOverlay();
  }

  function loadNoteStrokes() {
    try {
      noteStrokes = JSON.parse(localStorage.getItem(noteKey()) || "[]");
      if (!Array.isArray(noteStrokes)) noteStrokes = [];
    } catch {
      noteStrokes = [];
    }
    renderNotes();
  }

  function saveNoteStrokes() {
    localStorage.setItem(noteKey(), JSON.stringify(noteStrokes));
    markSaved("Saved offline");
  }

  function loadOverlayStrokes() {
    try {
      overlayStrokes = JSON.parse(localStorage.getItem(overlayKey()) || "[]");
      if (!Array.isArray(overlayStrokes)) overlayStrokes = [];
    } catch {
      overlayStrokes = [];
    }
    renderOverlay();
  }

  function saveOverlayStrokes() {
    localStorage.setItem(overlayKey(), JSON.stringify(overlayStrokes));
    markSaved("Marks saved");
  }

  // Pointer drawing handlers
  function getNormPoint(e, canvas) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)),
      y: Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height))
    };
  }

  function shouldAcceptPointer(e) {
    if (stylusOnly && e.pointerType === "touch") return false;
    return true;
  }

  function startStroke(e, target) {
    if (!shouldAcceptPointer(e)) return;
    if (target === "overlay" && !overlayDrawing) return;
    e.preventDefault();
    const canvas = target === "notes" ? notesCanvas : overlayCanvas;
    canvas.setPointerCapture(e.pointerId);
    activeTarget = target;
    activeStroke = {
      tool,
      color: inkColor,
      width: tool === "eraser" ? 20 : 2.3,
      overlay: target === "overlay",
      pts: [getNormPoint(e, canvas)]
    };
    if (target === "notes") {
      noteStrokes.push(activeStroke);
      renderNotes();
    } else {
      overlayStrokes.push(activeStroke);
      renderOverlay();
    }
  }

  function moveStroke(e, target) {
    if (!activeStroke || activeTarget !== target) return;
    e.preventDefault();
    const canvas = target === "notes" ? notesCanvas : overlayCanvas;
    activeStroke.pts.push(getNormPoint(e, canvas));
    if (target === "notes") renderNotes();
    else renderOverlay();
  }

  function endStroke(target) {
    if (!activeStroke || activeTarget !== target) return;
    activeStroke = null;
    activeTarget = null;
    if (target === "notes") saveNoteStrokes();
    else saveOverlayStrokes();
  }

  notesCanvas.addEventListener("pointerdown", (e) => startStroke(e, "notes"));
  notesCanvas.addEventListener("pointermove", (e) => moveStroke(e, "notes"));
  notesCanvas.addEventListener("pointerup", () => endStroke("notes"));
  notesCanvas.addEventListener("pointercancel", () => endStroke("notes"));

  overlayCanvas.addEventListener("pointerdown", (e) => startStroke(e, "overlay"));
  overlayCanvas.addEventListener("pointermove", (e) => moveStroke(e, "overlay"));
  overlayCanvas.addEventListener("pointerup", () => endStroke("overlay"));
  overlayCanvas.addEventListener("pointercancel", () => endStroke("overlay"));

  // Sync changes
  async function refreshAll() {
    renderPortals();
    updateHeaders();
    saveSelection();
    loadNoteStrokes();
    await loadBookView();
    await renderDownloadedLibrary();
  }

  libraryBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const opening = libraryPopover.classList.contains("hidden");
    closePopovers();
    if (opening) {
      libraryPopover.classList.remove("hidden");
      libraryBtn.classList.add("active");
      libraryBtn.setAttribute("aria-expanded", "true");
    }
  });

  notesLinksBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const opening = notesLinksPopover.classList.contains("hidden");
    closePopovers();
    if (opening) {
      notesLinksPopover.classList.remove("hidden");
      notesLinksBtn.classList.add("active");
      notesLinksBtn.setAttribute("aria-expanded", "true");
    }
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".popover-anchor")) closePopovers();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closePopovers();
  });

  libFilterClass.addEventListener("click", () => {
    libraryShowAll = false;
    libFilterClass.classList.add("active");
    libFilterAll.classList.remove("active");
    renderDownloadedLibrary();
  });

  libFilterAll.addEventListener("click", () => {
    libraryShowAll = true;
    libFilterAll.classList.add("active");
    libFilterClass.classList.remove("active");
    renderDownloadedLibrary();
  });

  yearSelect.addEventListener("change", () => {
    current.year = yearSelect.value;
    current.page = 1;
    refreshAll();
  });

  classSelect.addEventListener("change", () => {
    current.cls = classSelect.value;
    populateBooks();
    populateLessons();
    current.page = 1;
    refreshAll();
  });

  bookSelect.addEventListener("change", () => {
    current.bookId = bookSelect.value;
    populateLessons();
    current.page = 1;
    refreshAll();
  });

  lessonSelect.addEventListener("change", () => {
    current.lesson = lessonSelect.value;
    current.page = 1;
    refreshAll();
  });

  addLessonBtn.addEventListener("click", () => {
    const name = prompt("Enter lesson / chapter name:");
    if (!name || !name.trim()) return;
    const clean = name.trim();
    saveCustomLesson(clean);
    populateLessons();
    current.lesson = clean;
    lessonSelect.value = clean;
    current.page = 1;
    refreshAll();
  });

  // View modes & Focus (scoped to [data-mode] so library filter stays independent)
  document.querySelectorAll(".seg-btn[data-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".seg-btn[data-mode]").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      const mode = btn.dataset.mode;
      workspaceEl.classList.remove("mode-read", "mode-notes");
      if (mode === "read") workspaceEl.classList.add("mode-read");
      if (mode === "notes") workspaceEl.classList.add("mode-notes");
      requestAnimationFrame(resizeCanvases);
    });
  });

  focusBtn.addEventListener("click", () => {
    appEl.classList.add("focus-mode");
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
    requestAnimationFrame(resizeCanvases);
  });

  exitFocusBtn.addEventListener("click", () => {
    appEl.classList.remove("focus-mode");
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
    requestAnimationFrame(resizeCanvases);
  });

  // PDF Load / Attach / Remove
  function triggerPdfPicker() {
    pdfInput.value = "";
    pdfInput.click();
  }
  openPdfBtn.addEventListener("click", triggerPdfPicker);
  openPdfCardBtn.addEventListener("click", triggerPdfPicker);

  pdfInput.addEventListener("change", async () => {
    const file = pdfInput.files && pdfInput.files[0];
    if (!file) return;
    await dbPutPdf(bookKey(), file, file.name);
    markSaved("PDF saved offline");
    await loadBookView();
  });

  urlForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const url = pdfUrlInput.value.trim();
    if (!url) return;
    localStorage.setItem(`${URL_PREFIX}${bookKey()}`, url);
    pdfUrlInput.value = "";
    markSaved("Link attached");
    await loadBookView();
  });

  removePdfBtn.addEventListener("click", async () => {
    if (!confirm("Remove the attached PDF for this book? (Your notes stay saved.)")) return;
    await dbDeletePdf(bookKey());
    localStorage.removeItem(`${URL_PREFIX}${bookKey()}`);
    await loadBookView();
  });

  drawOverlayBtn.addEventListener("click", () => {
    setOverlayDrawing(!overlayDrawing);
  });

  clearOverlayBtn.addEventListener("click", () => {
    if (!confirm("Clear marks drawn on this book page?")) return;
    overlayStrokes = [];
    saveOverlayStrokes();
    renderOverlay();
  });

  // Note tools
  penToolBtn.addEventListener("click", () => {
    tool = "pen";
    penToolBtn.classList.add("active");
    eraserToolBtn.classList.remove("active");
  });

  eraserToolBtn.addEventListener("click", () => {
    tool = "eraser";
    eraserToolBtn.classList.add("active");
    penToolBtn.classList.remove("active");
  });

  document.querySelectorAll(".swatch").forEach((sw) => {
    sw.addEventListener("click", () => {
      document.querySelectorAll(".swatch").forEach((s) => s.classList.remove("active"));
      sw.classList.add("active");
      inkColor = sw.dataset.color;
      tool = "pen";
      penToolBtn.classList.add("active");
      eraserToolBtn.classList.remove("active");
    });
  });

  paperSelect.addEventListener("change", () => {
    paperStyle = paperSelect.value;
    renderNotes();
  });

  stylusOnlyBtn.addEventListener("click", () => {
    stylusOnly = !stylusOnly;
    stylusOnlyBtn.classList.toggle("active", stylusOnly);
    stylusOnlyBtn.setAttribute("aria-pressed", String(stylusOnly));
    stylusOnlyBtn.textContent = stylusOnly ? "Stylus on" : "Stylus only";
  });

  undoBtn.addEventListener("click", () => {
    if (noteStrokes.length > 0) {
      noteStrokes.pop();
      saveNoteStrokes();
      renderNotes();
    }
  });

  clearNoteBtn.addEventListener("click", () => {
    if (!confirm("Clear all handwriting on this page?")) return;
    noteStrokes = [];
    saveNoteStrokes();
    renderNotes();
  });

  exportPngBtn.addEventListener("click", () => {
    const link = document.createElement("a");
    const book = getSelectedBook();
    link.download = `educopy-class${current.cls}-${book.id}-${current.lesson}-p${current.page}.png`
      .replace(/[^a-z0-9._-]+/gi, "-");
    link.href = notesCanvas.toDataURL("image/png");
    link.click();
  });

  // Page navigation
  prevPageBtn.addEventListener("click", () => {
    if (current.page > 1) {
      current.page--;
      updateHeaders();
      saveSelection();
      loadNoteStrokes();
    }
  });

  nextPageBtn.addEventListener("click", () => {
    const total = getPageCount();
    if (current.page < total) {
      current.page++;
      updateHeaders();
      saveSelection();
      loadNoteStrokes();
    }
  });

  addPageBtn.addEventListener("click", () => {
    const next = getPageCount() + 1;
    setPageCount(next);
    current.page = next;
    updateHeaders();
    saveSelection();
    loadNoteStrokes();
  });

  window.addEventListener("resize", () => requestAnimationFrame(resizeCanvases));

  // Init
  loadSelection();
  populateYears();
  populateClasses();
  populateBooks();
  populateLessons();
  renderPortals();
  renderNotesPortals();
  refreshAll();
})();
