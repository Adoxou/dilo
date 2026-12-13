// Les applis affichées en onglets dans dilo.
// Pour en ajouter une : copie une ligne, change id (lettres sans espace), name, icon ("bus", "star" ou "app") et url.
window.DILO_APPS = [
  { id: "bus",   name: "Bus 43", icon: "bus",  url: "" }, // ← colle ici l'adresse de ton appli Bus 43 (https://…workers.dev)
  { id: "latif", name: "Latif",  icon: "star", url: "https://latif.heyadox.workers.dev/" }
];

// Clé PUBLIQUE des notifications (elle n'est pas secrète, elle peut rester ici).
window.RELAIS_CONFIG = Object.assign(window.RELAIS_CONFIG || {}, {
  vapidPublicKey: "BLP6cK5NUZf4zzo9q1rO_VOlc-q4QLldoubXkuy-6OmQUAmPLQaBa6D3j3iLd-modM5nowAkNESiUPynNd97bYE"
});
