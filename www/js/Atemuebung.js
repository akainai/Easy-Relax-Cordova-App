
const phasen = ["Einatmen","Halten","Ausatmen"];
let phaseIndex = 0;
let sekunden = 0;
let runde = 1;
let fertigeRunden = 0;
const maxRunden = 5;
const sekundenProPhase = 5;
let timer = null;
let pausiert = false;

document.addEventListener("DOMContentLoaded", initialisieren);

function initialisieren() {
  const kreis = document.getElementById("kreis");
  kreis.addEventListener("pointerdown", timerStarten);
  kreis.addEventListener("pointerup", timerStoppen);
  kreis.addEventListener("pointercancel", timerStoppen);
  kreis.addEventListener("pointerleave", timerStoppen);
  aktualisieren();
}

function timerStarten(event) {
  event.preventDefault();
  if (pausiert || timer) return;
  document.getElementById("kreis").classList.add("active");
  if (navigator.vibrate) navigator.vibrate(40);

  timer = setInterval(() => {
    sekunden++;
    if (sekunden >= sekundenProPhase) naechstePhase();
    else aktualisieren();
  }, 1000);
}

function timerStoppen() {
  if (timer) clearInterval(timer);
  timer = null;
  document.getElementById("kreis").classList.remove("active");
}

function naechstePhase() {
  timerStoppen();
  if (navigator.vibrate) navigator.vibrate(120);
  sekunden = 0;

  if (phaseIndex < phasen.length - 1) {
    phaseIndex++;
  } else {
    phaseIndex = 0;
    fertigeRunden++;
    if (runde < maxRunden) runde++;
    else {
      uebungBeenden();
      return;
    }
  }
  aktualisieren();
}

function pauseWechseln() {
  timerStoppen();
  pausiert = !pausiert;
  document.getElementById("pauseButton").textContent = pausiert ? "Weiter" : "Pause";
}

function aktualisieren() {
  document.getElementById("phase").textContent = phasen[phaseIndex];
  document.getElementById("sekunden").textContent = sekunden + " Sekunden";
  document.getElementById("runde").textContent = `Runde ${runde} von ${maxRunden}`;

  let html = "";
  for (let i=1; i<=maxRunden; i++) {
    if (i > 1) html += `<span class="line ${i-1 < runde ? "done" : ""}"></span>`;
    html += `<span class="round ${i <= fertigeRunden ? "done" : ""} ${i === runde ? "active" : ""}">${i}</span>`;
  }
  document.getElementById("runden").innerHTML = html;
}

async function uebungBeenden() {
  timerStoppen();

  const bisherigeUebungen = leseUebungen();

  const verbleibendeUebungen = bisherigeUebungen.filter(
    uebung => Number(uebung.id) !== 1 && uebung.name !== "Atemübung"
  );

  localStorage.setItem(
    STORAGE_EXERCISES,
    JSON.stringify(verbleibendeUebungen)
  );

  /*
   * Der bisherige Server-Endpunkt
   * ServiceHeutigeUebungenLoeschen
   * löscht alle heutigen Übungen.
   * Deshalb wird er hier nicht mehr aufgerufen.
   */

  alert("Sehr gut gemacht! Nur die Atemübung wurde entfernt.");
  location.href = "Home.html";
}
