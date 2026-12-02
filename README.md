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
