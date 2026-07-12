
let aktuelleUebung;

document.addEventListener("DOMContentLoaded", zeigeDetails);

function zeigeDetails() {
  try {
    aktuelleUebung = JSON.parse(localStorage.getItem(STORAGE_DETAIL));
  } catch (_) {}

  if (!aktuelleUebung) aktuelleUebung = demoExercises[0];

  document.getElementById("titel").textContent = aktuelleUebung.name;
  const schritte = (aktuelleUebung.anleitungsschritte || [])
    .map((text, index) => `<div class="step"><span class="step-number">${index+1}</span><span>${text}</span></div>`)
    .join("");

  document.getElementById("details").innerHTML = `
    <div class="detail-summary">
      <img src="${mapIcon(aktuelleUebung.iconPfad, aktuelleUebung.name)}" alt="">
      <div>
        <h3>Ziel: ${aktuelleUebung.ziel}</h3>
        <p>${aktuelleUebung.beschreibung}</p>
      </div>
    </div>
    <div class="steps-box">
      <h3>So geht’s:</h3>
      ${schritte}
    </div>`;
}

function starteUebung() {
  if (aktuelleUebung.name === "Atemübung") {
    location.href = "Atemuebung.html";
  } else {
    alert("Diese Übung ist noch nicht programmiert.");
  }
}
