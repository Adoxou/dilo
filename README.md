<p align="center"><img src="icon-192.png" width="96" alt="Logo dilo"></p>

<h1 align="center">dilo.</h1>

<p align="center">Envoie un fichier depuis un appareil, retrouve-le sur les autres.<br>Photos, vidéos, sons, PDF, textes : tout passe, et tout reste dans l'historique.</p>

<table>
<tr>
<td align="center" width="33%" valign="top"><img src="screen-1-connexion.png" width="230" alt="Écran de connexion"><br><b>Un compte, deux iPhone</b><br><sub>Tu te connectes une fois sur chaque appareil. Tout est synchronisé et reste privé.</sub></td>
<td align="center" width="33%" valign="top"><img src="screen-2-accueil.png" width="230" alt="Accueil"><br><b>Envoie n'importe quoi</b><br><sub>Un bouton pour envoyer un ou plusieurs fichiers, tous formats, jusqu'à 50 Mo chacun. Ou un simple texte, un lien.</sub></td>
<td align="center" width="33%" valign="top"><img src="screen-3-historique.png" width="230" alt="Historique"><br><b>Tout l'historique</b><br><sub>Aperçu des photos et vidéos, écoute des sons, filtres, recherche, et un badge « Nouveau » sur ce qui arrive de l'autre iPhone.</sub></td>
</tr>
<tr>
<td align="center" valign="top"><img src="screen-4-envoi.png" width="230" alt="Envoi en cours"><br><b>Ça part en direct</b><br><sub>La ligne s'anime pendant l'envoi, et le fichier apparaît sur l'autre iPhone en quelques secondes.</sub></td>
<td align="center" valign="top"><img src="screen-5-iphone.png" width="230" alt="Choix de l'iPhone"><br><b>Chaque iPhone a son nom</b><br><sub>Tu choisis une fois quel iPhone tu tiens, et tu sais toujours d'où vient chaque fichier.</sub></td>
<td align="center" valign="top"><br><br><br><b>Et aussi</b><br><sub>Un accueil avec tes tâches du jour et les derniers reçus, Une to-do list synchronisée, ton appli Bus 43 en onglet, des notifications quand l'autre iPhone envoie quelque chose, Des dossiers pour ranger tes envois (Beats, Taf…), un lecteur de musique avec forme d'onde et lecture à la suite, une intro animée au lancement, une vraie icône sur l'écran d'accueil, l'ouverture en plein écran, et le partage iOS pour enregistrer dans Fichiers ou Photos.</sub></td>
</tr>
</table>

---

## Installation (≈ 15 min, une seule fois)

### 1. Supabase (le stockage)
1. Crée un compte gratuit sur https://supabase.com → **New project** (nom : `dilo`, région : Paris / Europe).
   Note bien le mot de passe de la base, même si on ne s'en servira pas.
2. Une fois le projet prêt : menu de gauche **SQL Editor** → **New query** → colle tout le contenu de `setup.sql` → **Run**.
   Ça doit afficher « Success ».
3. Menu **Project Settings → API** : copie le **Project URL** et la clé **anon public**.
4. Ouvre `config.js` et colle ces deux valeurs à la place des `COLLE_ICI…`.
   ⚠️ Ne mets jamais la clé `service_role` (secrète) dans ce fichier.

### 2. GitHub Pages (l'hébergement)
1. Mets tous les fichiers de ce dossier à la racine de ton repo
   (Add file → Upload files → glisse tout → Commit).
2. Dans le repo : **Settings → Pages** → Source : *Deploy from a branch* → Branch : `main`, dossier `/ (root)` → **Save**.
3. Attends 1-2 minutes : ton appli est en ligne sur `https://TON-PSEUDO.github.io/NOM-DU-REPO/`.

### 3. Sur chaque iPhone
1. Ouvre l'adresse ci-dessus dans **Safari**.
2. Bouton Partager → **Sur l'écran d'accueil** → Ajouter.
3. Lance dilo depuis l'icône (plein écran, plus de barre Safari).
4. Premier iPhone : tape ton e-mail et un mot de passe → **Créer mon compte** → clique le lien reçu par mail → reviens dans l'appli et **Se connecter**.
   Deuxième iPhone : **Se connecter** avec le même e-mail et mot de passe.
5. Choisis quel iPhone c'est (iPhone 17 ou 15 Pro Max).

### 4. Fermer les inscriptions (important)
Une fois ton compte créé : Supabase → **Authentication → Sign In / Providers** (ou *Settings*) →
désactive **Allow new users to sign up**. Comme ça, personne d'autre ne peut utiliser ton stockage.

## À savoir
- Tous les formats passent (WAV compris), **50 Mo max par fichier**, **1 Go** au total.
- « Enregistrer » ouvre le menu de partage d'iOS → *Enregistrer dans Fichiers* ou *Enregistrer l'image/la vidéo*.
  Pour un gros fichier, le bouton devient « Toucher pour enregistrer » : touche une 2ᵉ fois.
- Supabase gratuit met le projet **en pause après 7 jours sans utilisation**.
  Si l'appli n'arrive plus à charger : va sur supabase.com → ton projet → **Restore**. Rien n'est perdu.
- Pour modifier l'appli : modifie les fichiers dans le repo, GitHub Pages se met à jour tout seul en 1-2 min
  (sur l'iPhone, ferme et relance l'appli).
