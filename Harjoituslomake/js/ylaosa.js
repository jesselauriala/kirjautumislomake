// Roope: nimi, salasana ja radiot
// Palauttaa true, jos kentät ovat kunnossa, muuten false.

export function tarkistaYlaosa() {
    const nimi = document.querySelector("#nimi").value.trim();
    const salasana = document.querySelector("#salasana").value;
    const kayttaja = document.querySelector('input[name="kayttaja"]:checked');

    if (nimi === "") {
        alert("Kirjoita nimi.");
        return false;
    }

    if (salasana === "") {
        alert("Kirjoita salasana.");
        return false;
    }

    if (kayttaja === null) {
        alert("Valitse, millainen koneen käyttäjä olet.");
        return false;
    }

    return true;
}