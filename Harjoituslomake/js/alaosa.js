// Jesse: checkboxit, select ja textarea

export function tarkistaAlaosa() {
    
    const mielipiteet = document.querySelectorAll('input[name="mielipide"]:checked');
    const aine = document.querySelector("#aine").value;
    const palaute = document.querySelector("#palaute").value.trim();

    if (mielipiteet.length === 0) {
        alert("Valitse vähintään yksi mielipide.");
        return false;
    }

    if (!aine) {
        alert("Valitse lempiaineesi.");
        return false;
    }

    if (!palaute) {
        alert("Kirjoita palautetta.");
        return false;
    }

    return true;
}
