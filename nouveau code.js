document.getElementById("btn").addEventListener("click", function () {
    let mdp1 = document.getElementById("mdp1").value.trim();
    let mdp2 = document.getElementById("mdp2").value.trim();
    let erreur = document.getElementById("erreur");

    // Réinitialiser le message
    erreur.textContent = "";

    // Vérifier que tous les champs sont remplis
    if (mdp1 === "" || mdp2 === "") {
        erreur.textContent = "⚠ Veuillez remplir tous les champs.";
        return;
    }

    // Vérifier que les mots de passe sont identiques
    if (mdp1 !== mdp2) {
        erreur.textContent = "⚠ Les mots de passe ne sont pas identiques.";
        return;
    }

    // Si tout est correct → redirection
    window.location.href = "login.html";
});