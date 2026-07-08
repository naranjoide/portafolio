/* Translation dictionary. Add a key here, then use data-i18n="key" on any
   element (its textContent gets swapped) or data-i18n-attr="placeholder:key"
   for attributes. See README.md for how this works. */

const I18N = {
  "nav.home": { es: "Inicio", en: "Home" },
  "nav.htb": { es: "Hack The Box", en: "Hack The Box" },
  "nav.thl": { es: "TheHackersLabs", en: "TheHackersLabs" },
  "nav.psw": { es: "PortSwigger", en: "PortSwigger" },
  "nav.about": { es: "Sobre mí", en: "About" },

  "role": { es: "Estudiante de Ciberseguridad", en: "Cybersecurity Student" },
  "tagline": { es: "Aprendiendo a romper cosas para aprender a protegerlas.", en: "Learning to break things in order to learn how to defend them." },

  "home.eyebrow": { es: "Portafolio · Write-ups", en: "Portfolio · Write-ups" },
  "home.title": { es: "Hola, soy Agustín.", en: "Hi, I'm Agustín." },
  "home.lede": {
    es: "Estoy dando mis primeros pasos serios en ciberseguridad: resolviendo máquinas, laboratorios web y documentando todo el proceso — errores incluidos — para consolidar lo que aprendo y compartirlo con quien recién empieza como yo.",
    en: "I'm taking my first serious steps into cybersecurity: solving boxes, web labs, and documenting the whole process — mistakes included — to lock in what I learn and share it with anyone starting out like me."
  },
  "home.terminal": { es: "estado", en: "status" },
  "home.terminal.value": { es: "estudiando_todos_los_dias", en: "studying_every_day" },
  "home.platforms.title": { es: "Dónde practico", en: "Where I practice" },
  "home.recent.title": { es: "Write-ups recientes", en: "Recent write-ups" },

  "platform.htb.name": { es: "Hack The Box", en: "Hack The Box" },
  "platform.htb.desc": { es: "Máquinas y retos de explotación de extremo a extremo.", en: "End-to-end machine and challenge exploitation." },
  "platform.thl.name": { es: "TheHackersLabs", en: "TheHackersLabs" },
  "platform.thl.desc": { es: "Laboratorios de la comunidad hispana de ciberseguridad.", en: "Labs from the Spanish-speaking security community." },
  "platform.psw.name": { es: "PortSwigger", en: "PortSwigger" },
  "platform.psw.desc": { es: "Web Security Academy: labs de vulnerabilidades web.", en: "Web Security Academy: web vulnerability labs." },
  "platform.entries": { es: "entradas", en: "entries" },

  "empty.title": { es: "Todavía no hay write-ups publicados aquí.", en: "No write-ups published here yet." },
  "empty.body": { es: "Vuelve pronto — esta sección se actualiza a medida que completo nuevas máquinas y laboratorios.", en: "Check back soon — this section updates as I complete new machines and labs." },

  "footer.built": { es: "Construido con HTML, CSS y JS puro.", en: "Built with plain HTML, CSS and JS." },
  "footer.updated": { es: "Última actualización", en: "Last updated" },

  "stamp.platform": { es: "plataforma", en: "platform" },
  "stamp.status": { es: "estado", en: "status" },
  "stamp.status.active": { es: "activo", en: "active" },
  "stamp.entries": { es: "entradas", en: "entries" },

  "htb.title": { es: "Hack The Box", en: "Hack The Box" },
  "htb.lede": {
    es: "Write-ups de máquinas y retos de Hack The Box: reconocimiento, explotación y escalada de privilegios, paso a paso.",
    en: "Write-ups of Hack The Box machines and challenges: recon, exploitation and privilege escalation, step by step."
  },

  "thl.title": { es: "TheHackersLabs", en: "TheHackersLabs" },
  "thl.lede": {
    es: "Laboratorios de TheHackersLabs, una plataforma de la comunidad hispana orientada a escenarios realistas de intrusión.",
    en: "Labs from TheHackersLabs, a Spanish-speaking community platform focused on realistic intrusion scenarios."
  },

  "psw.title": { es: "PortSwigger Web Security Academy", en: "PortSwigger Web Security Academy" },
  "psw.lede": {
    es: "Resolución de laboratorios de la Web Security Academy de PortSwigger, enfocados en vulnerabilidades web específicas.",
    en: "Solutions to PortSwigger's Web Security Academy labs, each focused on a specific web vulnerability."
  },

  "about.title": { es: "Sobre mí", en: "About me" },
  "about.lede": {
    es: "Me llamo Agustín Pérez. Estoy construyendo mi camino en ciberseguridad desde cero: estudio por mi cuenta, practico en HTB, TheHackersLabs y PortSwigger, y documento cada write-up para ordenar mis ideas y recibir feedback de la comunidad.",
    en: "My name is Agustín Pérez. I'm building my path into cybersecurity from the ground up: studying on my own, practicing on HTB, TheHackersLabs and PortSwigger, and documenting every write-up to organize my thinking and get feedback from the community."
  },
  "about.goal.title": { es: "Objetivo", en: "Goal" },
  "about.goal.body": {
    es: "Convertirme en profesional de ciberseguridad. Este sitio es mi cuaderno de bitácora público mientras llego ahí.",
    en: "To become a cybersecurity professional. This site is my public logbook on the way there."
  },

  "backlink": { es: "volver", en: "back" }
};

function applyLanguage(lang) {
  document.documentElement.setAttribute("lang", lang);
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const entry = I18N[key];
    if (entry && entry[lang]) el.textContent = entry[lang];
  });
  document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    el.getAttribute("data-i18n-attr").split(",").forEach((pair) => {
      const [attr, key] = pair.split(":").map((s) => s.trim());
      const entry = I18N[key];
      if (entry && entry[lang]) el.setAttribute(attr, entry[lang]);
    });
  });
  document.querySelectorAll(".lang-toggle button").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
  });
  try { localStorage.setItem("site-lang", lang); } catch (e) { /* storage unavailable, ignore */ }
}

function getInitialLanguage() {
  try {
    const saved = localStorage.getItem("site-lang");
    if (saved === "es" || saved === "en") return saved;
  } catch (e) { /* ignore */ }
  return (navigator.language || "es").toLowerCase().startsWith("en") ? "en" : "es";
}

document.addEventListener("DOMContentLoaded", () => {
  applyLanguage(getInitialLanguage());
  document.querySelectorAll(".lang-toggle button").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang")));
  });
});
