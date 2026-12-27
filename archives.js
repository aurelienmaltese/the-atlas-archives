const recherche = document.querySelector("#recherche-archives");
const archives = document.querySelectorAll(".index-archives li");
const filtres = document.querySelectorAll(
    '.filtres-archives input[name="statut"]'
);

function filtrerArchives() {
    const saisie = recherche.value.trim().toLowerCase();

    const statutsSelectionnes = Array.from(filtres)
        .filter(filtre => filtre.checked)
        .map(filtre => filtre.value);

    for (const archive of archives) {
        const texte = archive.textContent.toLowerCase();
        const correspondRecherche = texte.includes(saisie);
        const correspondStatut = statutsSelectionnes.includes(
            archive.dataset.statut
        );

        archive.hidden = !(correspondRecherche && correspondStatut);
    }
}

recherche.addEventListener("input", filtrerArchives);

for (const filtre of filtres) {
    filtre.addEventListener("change", filtrerArchives);
}

filtrerArchives();