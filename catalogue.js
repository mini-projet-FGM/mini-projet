// Liste des livres
const livres = [
    /* Informatique */
    { titre: "Algorithme", auteur: "Cormen", annee: 2009, filiere: "informatique" },
    { titre: "Programmation en C", auteur: "Brian Kernighan", annee: 1988, filiere: "informatique" },
    { titre: "Web Développement", auteur: "MDN", annee: 2020, filiere: "informatique" },

    /* Mathématiques */
    { titre: "Analyse - Tome 1", auteur: "Jean-Marie Monier", annee: 2010, filiere: "mathematiques" },
    { titre: "Algèbre", auteur: "Serge Lang", annee: 2005, filiere: "mathematiques" },
    { titre: "Probabilité", auteur: "Meyer", annee: 1998, filiere: "mathematiques" },

    /* Physique */
    { titre: "Mécanique", auteur: "Landau", annee: 1976, filiere: "physique" },
    { titre: "Physique Moderne", auteur: "Tipler", annee: 2008, filiere: "physique" },
    { titre: "Thermodynamique", auteur: "Atkins", annee: 2011, filiere: "physique" },

    /* Biologie */
    { titre: "Biologie", auteur: "Campbell", annee: 2009, filiere: "biologie" },
    { titre: "Génétique", auteur: "Hartwell", annee: 2015, filiere: "biologie" },
    { titre: "Microbiologie", auteur: "Prescott", annee: 2013, filiere: "biologie" },

    /* Chimie */
    { titre: "Chimie Organique", auteur: "Clayden", annee: 2012, filiere: "chimie" },
    { titre: "Chimie Physique", auteur: "Atkins", annee: 2014, filiere: "chimie" },
    { titre: "Chimie Générale", auteur: "Petrucci", annee: 2010, filiere: "chimie" },

    /* Géologie */
    { titre: "Principes de Géologie", auteur: "Charles Lyell", annee: 1990, filiere: "geologie" },
    { titre: "Essentials of Geology", auteur: "Lutgens & Tarbuck", annee: 2016, filiere: "geologie" },
    { titre: "Structural Geology", auteur: "Haakon Fossen", annee: 2010, filiere: "geologie" },
    { titre: "Earth: Introduction to Physical Geology", auteur: "Tarbuck", annee: 2013, filiere: "geologie" },
    { titre: "Sedimentology and Stratigraphy", auteur: "Nichols", annee: 2009, filiere: "geologie" }
];

// Fonction pour afficher les livres
function afficherLivres(liste) {
    const catalogue = document.getElementById("catalogue");
    catalogue.innerHTML = "";

    liste.forEach(livre => {
        catalogue.innerHTML += `
            <div class="book-card">
                <div class="book-title">${livre.titre}</div>
                <div class="book-author">Auteur : ${livre.auteur}</div>
                <div class="book-year">Année : ${livre.annee}</div>
                <div class="book-field">Filière : ${livre.filiere}</div>
            </div>
        `;
    });
}

// Filtrage par filière uniquement
function filtrer() {
    const filiere = document.getElementById("filiereSelect").value;
    const resultat = livres.filter(livre => filiere === "" || livre.filiere === filiere);
    afficherLivres(resultat);
}

// Affichage initial
afficherLivres(livres);

// Événement sur le select
document.getElementById("filiereSelect").addEventListener("change", filtrer);