
let alleUebungen = [];
let ausgewaehlt = new Set();

document.addEventListener("DOMContentLoaded", ladeUebungen);

async function ladeUebungen() {
  ausgewaehlt = new Set(leseUebungen().map(e => Number(e.id)));

  try {
    const response = await fetch(`${API_BASE_URL}/ServiceUebungenAnzeigen`);
    if (!response.ok) throw new Error("HTTP " + response.status);
    alleUebungen = (await response.json()).map(normalizeExercise);
  } catch (error) {
    alleUebungen = demoExercises;
    zeigeStatus("Server nicht erreichbar – Demodaten werden angezeigt");
  }
  zeigeListe();
}

function zeigeListe() {
  document.getElementById("liste").innerHTML =
    alleUebungen.map(e => uebungKarte(e, true, ausgewaehlt.has(Number(e.id)))).join("");

  document.querySelectorAll(".exercise-card").forEach(karte => {
    karte.addEventListener("click", () => {
      const id = Number(karte.dataset.id);
      ausgewaehlt.has(id) ? ausgewaehlt.delete(id) : ausgewaehlt.add(id);
      zeigeListe();
    });
  });
}

async function speichereUebungen() {
  const liste = alleUebungen.filter(e => ausgewaehlt.has(Number(e.id)));
  if (liste.length === 0) {
    zeigeStatus("Bitte mindestens eine Übung auswählen");
    return;
  }

  localStorage.setItem(STORAGE_EXERCISES, JSON.stringify(liste));

  const benutzername = localStorage.getItem(STORAGE_USER) || "";
  const datum = new Date().toISOString().slice(0, 10);
  const daten = liste.map(e => ({
    benutzername: benutzername,
    uebungId: e.id,
    datum: datum,
    status: "ausgewaehlt"
  }));

  try {
    const response = await fetch(`${API_BASE_URL}/ServiceHeutigeUebungSpeichern`, {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify(daten)
    });
    zeigeStatus(response.ok ? "Lokal und auf dem Server gespeichert" : "Nur lokal gespeichert");
  } catch (error) {
    zeigeStatus("Nur lokal gespeichert. Server nicht erreichbar.");
  }

  setTimeout(() => location.href = "Home.html", 700);
}
