document.getElementById("searchForm").addEventListener("submit", function(e){
    e.preventDefault();

    const titre = document.getElementById("titre").value.trim();
    const auteur = document.getElementById("auteur").value.trim();
    const filiere = document.getElementById("filiere").value;

    let resultat = " Résultat : ";

    if (titre) resultat += `<br>• Titre : <b>${titre}</b>`;
    if (auteur) resultat += `<br>• Auteur : <b>${auteur}</b>`;
    if (filiere) resultat += `<br>• Filière : <b>${filiere}</b>`;

    if (!titre && !auteur && !filiere) {
        resultat = "⚠️ Veuillez saisir un terme de recherche.";
    }

    document.getElementById("resultat").innerHTML = resultat;
});
function rechercherFiliere() {
    const select = document.getElementById("filiereSelect");
    const valeur = select.value;

    if (valeur !== "") {
        window.location.href = valeur;
    }
}