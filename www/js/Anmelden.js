
async function anmelden(event) {
  event.preventDefault();
  const benutzername = document.getElementById("benutzername").value.trim();
  const passwort = document.getElementById("passwort").value.trim();

  if (!benutzername) { zeigeStatus("Bitte Benutzername eingeben"); return false; }
  if (!passwort) { zeigeStatus("Bitte Passwort eingeben"); return false; }

  try {
    const url = `${API_BASE_URL}/ServiceLoginPruefen?benutzername=${encodeURIComponent(benutzername)}&passwort=${encodeURIComponent(passwort)}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Serverfehler: " + response.status);

    const antwort = (await response.text()).trim();
    if (antwort !== "Login erfolgreich") {
      zeigeStatus("Benutzername oder Passwort falsch");
      return false;
    }

    localStorage.setItem(STORAGE_USER, benutzername);
    location.href = "Home.html";
  } catch (error) {
    zeigeStatus("Keine Verbindung zum Server");
  }
  return false;
}
