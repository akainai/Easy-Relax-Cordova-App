
const API_BASE_URL = "http://127.0.0.1:8080/EasyRelax";
const STORAGE_USER = "easyRelaxBenutzername";
const STORAGE_EXERCISES = "easyRelaxHeutigeUebungen";
const STORAGE_DETAIL = "easyRelaxDetailUebung";

const demoExercises = [
  {id:1,name:"Atemübung",beschreibung:"Ruhig atmen und entspannen",dauer:"ca. 3 Minuten",iconPfad:"img/atem.png",ziel:"Ruhiger werden und bewusst atmen.",anleitungsschritte:["Suche dir eine bequeme Sitzposition.","Tippe auf „Übung starten“.","Halte den Kreis gedrückt und atme langsam ein.","Lasse den Kreis los, wenn du bereit für die nächste Phase bist.","Folge den Anweisungen: Einatmen, Halten und Ausatmen."]},
  {id:2,name:"Entspannungsübung",beschreibung:"Kurz zur Ruhe kommen",dauer:"ca. 3 Minuten",iconPfad:"img/entspannung.png",ziel:"Körper und Gedanken beruhigen.",anleitungsschritte:["Setze dich bequem hin.","Schließe kurz die Augen.","Entspanne Schultern, Arme und Beine.","Atme ruhig weiter."]},
  {id:3,name:"Schulterübung",beschreibung:"Schultern lockern",dauer:"ca. 3 Minuten",iconPfad:"img/schulter.png",ziel:"Spannungen im Schulterbereich lösen.",anleitungsschritte:["Sitze oder stehe aufrecht.","Ziehe beide Schultern langsam hoch.","Halte kurz.","Lasse die Schultern locker."]},
  {id:4,name:"Bewegungsübung",beschreibung:"Kurze Bewegungspause",dauer:"ca. 5 Minuten",iconPfad:"img/bewegung.png",ziel:"Den Körper sanft aktivieren.",anleitungsschritte:["Sorge für genügend Platz.","Bewege Arme und Beine langsam.","Atme gleichmäßig.","Beende die Übung ohne Hast."]},
  {id:5,name:"Dehnübung",beschreibung:"Arme und Schultern lockern",dauer:"ca. 4 Minuten",iconPfad:"img/dehn.png",ziel:"Beweglichkeit verbessern.",anleitungsschritte:["Stelle dich stabil hin.","Strecke einen Arm nach oben.","Dehne dich sanft zur Gegenseite.","Wechsle die Seite."]}
];

function leseUebungen() {
  try { return JSON.parse(localStorage.getItem(STORAGE_EXERCISES) || "[]"); }
  catch (_) { return []; }
}
function zeigeStatus(text, id="status") {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}
function normalizeExercise(raw) {
  const schritte = raw.anleitungsschritte || raw.schritte || [];
  return {
    id: Number(raw.id),
    name: raw.name || "",
    beschreibung: raw.beschreibung || "",
    dauer: raw.dauer || "",
    iconPfad: mapIcon(raw.iconPfad, raw.name),
    ziel: raw.ziel || "",
    anleitungsschritte: Array.isArray(schritte) ? schritte : String(schritte).split("|")
  };
}
function mapIcon(path, name="") {
  const text = `${path || ""} ${name || ""}`.toLowerCase();
  if (text.includes("atem")) return "img/atem.png";
  if (text.includes("entspann")) return "img/entspannung.png";
  if (text.includes("schulter")) return "img/schulter.png";
  if (text.includes("beweg")) return "img/bewegung.png";
  if (text.includes("dehn")) return "img/dehn.png";
  return "img/atem.png";
}
function uebungKarte(e, selectable=false, selected=false) {
  return `
    <div class="exercise-card ${selected ? "selected" : ""}" data-id="${e.id}">
      <img src="${mapIcon(e.iconPfad,e.name)}" alt="">
      <div>
        <h3>${e.name}</h3>
        <p>${e.beschreibung}</p>
        <small>◷ ${e.dauer}</small>
      </div>
      ${selectable ? `<div class="check">${selected ? "✓" : ""}</div>` : "<span></span>"}
    </div>`;
}


function seitenMenueOeffnen() {
  document.getElementById("sidebar")?.classList.add("open");
  document.getElementById("drawerOverlay")?.classList.add("open");
}

function seitenMenueSchliessen() {
  document.getElementById("sidebar")?.classList.remove("open");
  document.getElementById("drawerOverlay")?.classList.remove("open");
}

function abmelden() {
  localStorage.removeItem(STORAGE_USER);
  location.href = "Anmelden.html";
}

function appShell(titel, aktiveSeite, zurueckLink = "") {
  const back = zurueckLink
    ? `<a class="icon-button" href="${zurueckLink}" aria-label="Zurück">‹</a>`
    : `<span></span>`;

  return `
    <header class="appbar">
      ${back}
      <div class="appbar-title">${titel}</div>
      <button class="icon-button" type="button"
              onclick="seitenMenueOeffnen()" aria-label="Menü">☰</button>
    </header>

    <div id="drawerOverlay" class="drawer-overlay"
         onclick="seitenMenueSchliessen()"></div>

    <aside id="sidebar" class="sidebar">
      <div class="sidebar-logo">🧘</div>
      <h2>Ruhe Hilfe</h2>

      <a class="${aktiveSeite === "home" ? "active" : ""}"
         href="Home.html">⌂ Home</a>
      <a class="${aktiveSeite === "liste" ? "active" : ""}"
         href="Uebungsliste.html">🧘 Übungen auswählen</a>
      <a class="${aktiveSeite === "details" ? "active" : ""}"
         href="Uebungsdetails.html">▤ Übungsdetails</a>
      <a class="${aktiveSeite === "atem" ? "active" : ""}"
         href="Atemuebung.html">◌ Atemübung</a>
      <button type="button" onclick="abmelden()">↪ Abmelden</button>
    </aside>
  `;
}
