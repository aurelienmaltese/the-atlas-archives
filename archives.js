const recherche = document.querySelector("#recherche-archives");
const archives = document.querySelectorAll(".index-archives li");

recherche.addEventListener("input", () => {
    const saisie = recherche.value.trim().toLowerCase();

    for (const archive of archives) {
        const texte = archive.textContent.toLowerCase();
        archive.hidden = !texte.includes(saisie);
    }
});