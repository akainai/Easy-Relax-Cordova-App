
document.addEventListener("DOMContentLoaded", zeigeHome);

function zeigeHome() {
  const benutzer = localStorage.getItem(STORAGE_USER);
  if (!benutzer) { location.href = "Anmelden.html"; return; }

  document.getElementById("name").textContent = benutzer + "!";
  const uebungen = leseUebungen();
  const bereich = document.getElementById("uebungsbereich");
  const link = document.getElementById("auswahlLink");

  if (uebungen.length === 0) {
    bereich.innerHTML = '<div class="empty">Du hast heute keine Übungen<br>gewählt</div>';
    link.textContent = "Übungen auswählen";
    return;
  }

  bereich.innerHTML = uebungen.map(e => uebungKarte(e)).join("");
  link.textContent = "Übungen ändern";

  document.querySelectorAll(".exercise-card").forEach(karte => {
    karte.addEventListener("click", () => {
      const uebung = uebungen.find(e => Number(e.id) === Number(karte.dataset.id));
      localStorage.setItem(STORAGE_DETAIL, JSON.stringify(uebung));
      location.href = "Uebungsdetails.html";
    });
  });
}
