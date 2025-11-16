document.getElementById("formulaire").addEventListener("submit", function(event) {
  event.preventDefault(); // Empêche l'envoi automatique

  const nom = document.getElementById("nom").value.trim();
  const email = document.getElementById("email").value.trim();

  if (nom === "" || email === "") {
    document.getElementById("message").textContent = "Veuillez remplir tous les champs.";
    document.getElementById("message").style.color = "red";
  } else {
    document.getElementById("message").textContent = "Formulaire envoyé avec succès !";
    document.getElementById("message").style.color = "green";
  }
});
