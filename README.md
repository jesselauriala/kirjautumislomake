# kirjautumislomake
Tällä repolla harjoittelemme ryhmätyöskentelyä.


# Luokkakartta – kirjautumislomake

Roope tekee HTML:n, Jesse tekee CSS:n samaan aikaan.
**Älkää lisätkö tai muuttako luokkia kertomatta toiselle.**

| Luokka     | Elementti | Mitä sisällä |
|------------|-----------|--------------|
| `sivu`     | main      | koko sivu, sisällä `lomake` |
| `lomake`   | form      | otsikko, kentät, ryhmät ja napit |
| `otsikko`  | h1        | – |
| `kentta`   | div       | yksi label + input / select / textarea |
| `ryhma`    | fieldset  | legend + useampi `valinta` |
| `valinta`  | label     | yksi radio tai checkbox + teksti |
| `napit`    | div       | kaikki napit rinnakkain |
| `nappi`    | button    | kaikki napit saavat tämän |
| `laheta`   | button    | lisäluokka Lähetä-napille: `class="nappi laheta"` |

## Valitsimet, joihin CSS voi luottaa

`.kentta label`, `.kentta input`, `.kentta select`, `.kentta textarea`,
`.ryhma legend`, `.valinta input`, `.nappi:hover`, `.laheta`

## JS-rajapinta

JavaScript on jaettu kolmeen moduuliin kansiossa `Harjoituslomake/js/`.
HTML lataa vain `main.js`:n, joka hakee kaksi muuta importeilla.

| Tiedosto | Tekijä | Sisältö |
|----------|--------|---------|
| `main.js`   | Roope | kuuntelee lomakkeen submitia ja kutsuu molempia tarkistuksia |
| `ylaosa.js` | Roope | exporttaa `tarkistaYlaosa()`: nimi, salasana, radiot |
| `alaosa.js` | Jesse | exporttaa `tarkistaAlaosa()`: checkboxit, select, textarea |

**Säännöt**
- Kumpikin tarkistusfunktio palauttaa `true`, jos kentät ovat kunnossa, muuten `false`.
- Virheistä ilmoitetaan `alert`illa.
- Funktioiden nimiä ei muuteta kertomatta toiselle, koska `main.js` importtaa ne nimellä.
- Muokkaa vain omaa tiedostoasi. `main.js`:ään tehtävistä muutoksista sovitaan yhdessä.
