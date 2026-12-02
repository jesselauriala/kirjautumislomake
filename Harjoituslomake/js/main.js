// Yhteinen aloituspiste: HTML lataa vain tämän tiedoston.
import { tarkistaYlaosa } from "./ylaosa.js";
import { tarkistaAlaosa } from "./alaosa.js";

// TODO (Roope): kuuntele lomakkeen submit-tapahtumaa,
// kutsu molempia tarkistuksia ja estä lähetys, jos jompikumpi palauttaa false.


document.querySelector(".lomake").addEventListener("submit", (event) => {
    const ylaosaOk = tarkistaYlaosa();
    const alaosaOk = tarkistaAlaosa();

    if (!ylaosaOk || !alaosaOk) {
        event.preventDefault();
    }
});