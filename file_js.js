// Sélection du formulaire
const form = document.querySelector("form");

form.addEventListener("submit", function(event) {
    event.preventDefault(); // Empêche le rechargement automatique

    // Récupérer les valeurs
    const nom = document.querySelector('input[type="text"]').value;
    const matricule = document.querySelectorAll('input[type="text"]')[1].value;
    const role = document.querySelector('input[name="role"]:checked').value;

    // Vérification simple
    if (nom.trim() === "" || matricule.trim() === "") {
        alert("Veuillez remplir tous les champs !");
        return;
    }

    // (Optionnel) Sauvegarder dans localStorage
    localStorage.setItem("nomUtilisateur", nom);
    localStorage.setItem("roleUtilisateur", role);

    // Redirection vers le dashboard
    window.location.href = "dashbord.html";
});