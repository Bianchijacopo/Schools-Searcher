async function cercaScuola() {
    const nomeScuola = document.getElementById("scuola").value.toLowerCase();

    //con questo scriverò dentro il div
    const risposta = document.getElementById("risultato");

    risposta.innerHTML = "Sto cercando...";

    try {
        const response = await fetch("https://www.dati.lombardia.it/resource/2nxk-u33b.json");

        //array di oggetti
        const data = await response.json();

        const scuoleFiltrate =
            data.filter(scuola => scuola.istituto_superiore_cfp.toLowerCase().includes(nomeScuola));

        if (scuoleFiltrate.length === 0) {
            risposta.innerHTML = '<div class="no-results">Nessuna scuola trovata.</div>';
        }
        else {
            risposta.innerHTML = scuoleFiltrate.map(scuola => `
    <div class="risultato-scuole">
        <h3>${scuola.istituto_superiore_cfp}</h3>
        <p><strong>Tipologia:</strong> ${scuola.tipologia}</p>
        <p><strong>Indirizzo:</strong> ${scuola.indirizzo}</p>
        <p><strong>Anno scolastico:</strong> ${scuola.anno_scolastico}</p>
        <p><strong>Iscritti:</strong> ${scuola.iscritti}</p>
        <p><strong>Ritirati:</strong> ${scuola.ritirati}</p>
        <p><strong>Privatisti:</strong> ${scuola.privatisti}</p>
        <p><strong>Scrutinati:</strong> ${scuola.scrutinati}</p>
        <p><strong>Non ammessi:</strong> ${scuola.non_ammessi}</p>
        <p><strong>Ammessi:</strong> ${scuola.ammessi}</p>
        <p><strong>Non promossi:</strong> ${scuola.non_promossi}</p>
        <p><strong>Promossi:</strong> ${scuola.promossi}</p>
    </div>
`).join("");
        }

    } catch (error) {
        risposta.innerHTML = "Si è verificato un errore durante la ricerca della scuola.";
    }
}