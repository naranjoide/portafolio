/* Lee data/writeups.json y pinta las tarjetas en cada página.
   Formato de cada entrada:
   {
     "id": "htb-ejemplo",
     "platform": "htb" | "thl" | "psw",
     "title": "Nombre de la máquina/lab",
     "date": "2026-07-01",       // YYYY-MM-DD, para poder ordenar
     "description": "resumen de una línea",
     "tags": ["Linux", "SQLi"],
     "difficulty": "easy" | "medium" | "hard" | "",
     "file": "htb-ejemplo.html"  // archivo del write-up, en la raíz del sitio
   }
*/

const DOT_CLASS = { htb: "dot-htb", thl: "dot-thl", psw: "dot-psw" };
const DATA_PATH = document.body.dataset.dataPath || "data/writeups.json";

async function fetchWriteups() {
  try {
    const res = await fetch(DATA_PATH);
    if (!res.ok) return [];
    return await res.json();
  } catch (e) {
    console.error("No se pudo cargar data/writeups.json", e);
    return [];
  }
}

function entryCardHTML(entry, basePath) {
  const dot = DOT_CLASS[entry.platform] || "";
  const diffClass = entry.difficulty ? `difficulty-${entry.difficulty}` : "";
  const diffLabel = entry.difficulty
    ? entry.difficulty.charAt(0).toUpperCase() + entry.difficulty.slice(1)
    : "";
  const tags = (entry.tags || []).map((t) => `<span class="tag">${t}</span>`).join("");
  return `
    <a class="entry-card" href="${basePath}${entry.file}">
      <div class="entry-top">
        <h3 class="entry-title"><span class="platform-dot ${dot}"></span>${entry.title}</h3>
        <span class="entry-date">${entry.date || ""}</span>
      </div>
      ${entry.description ? `<p class="entry-desc">${entry.description}</p>` : ""}
      <div class="tag-row">
        ${diffLabel ? `<span class="tag ${diffClass}">${diffLabel}</span>` : ""}
        ${tags}
      </div>
    </a>`;
}

function sortByDateDesc(list) {
  return [...list].sort((a, b) => (b.date || "").localeCompare(a.date || ""));
}

/* Página de una plataforma (htb.html / thehackerslabs.html / portswigger.html) */
async function renderPlatformPage(platform) {
  const list = document.getElementById("entry-list");
  const empty = document.getElementById("empty-state");
  const countEl = document.getElementById("stamp-entries");
  if (!list) return;

  const all = await fetchWriteups();
  const entries = sortByDateDesc(all.filter((e) => e.platform === platform));

  if (countEl) countEl.textContent = String(entries.length).padStart(2, "0");

  if (entries.length === 0) {
    list.innerHTML = "";
    if (empty) empty.style.display = "block";
    return;
  }
  if (empty) empty.style.display = "none";
  list.innerHTML = entries.map((e) => entryCardHTML(e, "")).join("");
}

/* Página de inicio: contadores por plataforma + últimos write-ups */
async function renderHomePage() {
  const recentList = document.getElementById("recent-list");
  const recentEmpty = document.getElementById("recent-empty");
  if (!recentList) return;

  const all = await fetchWriteups();
  const counts = { htb: 0, thl: 0, psw: 0 };
  all.forEach((e) => { if (counts[e.platform] !== undefined) counts[e.platform]++; });

  Object.keys(counts).forEach((k) => {
    const el = document.getElementById(`count-${k}`);
    if (el) el.textContent = String(counts[k]).padStart(2, "0");
  });

  const recent = sortByDateDesc(all).slice(0, 5);
  if (recent.length === 0) {
    recentList.innerHTML = "";
    if (recentEmpty) recentEmpty.style.display = "block";
    return;
  }
  if (recentEmpty) recentEmpty.style.display = "none";
  recentList.innerHTML = recent
    .map((e) => entryCardHTML(e, e.platform === "htb" ? "" : e.platform === "thl" ? "" : ""))
    .join("");
}

document.addEventListener("DOMContentLoaded", () => {
  const platform = document.body.dataset.platform;
  if (platform) renderPlatformPage(platform);
  if (document.body.dataset.page === "home") renderHomePage();
});
