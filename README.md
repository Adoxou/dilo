<p align="center"><img src="icon-192.png" width="96" alt="Logo dilo"></p>

<h1 align="center">dilo.</h1>

<p align="center"><b>Tout passe, d'un appareil à l'autre.</b><br>Fichiers, textes, tâches et musique, synchronisés entre ton iPhone, ton Mac et ton PC, dans une appli en verre façon iOS 26.</p>

<p align="center"><img src="spot-intro.gif" width="760" alt="Spot de présentation de dilo"><br><sub><a href="https://adoxou.github.io/dilo/dilo-spot.mp4">▶ Regarder le spot complet (vidéo HD, 39 s, 60 i/s)</a></sub></p>

<table>
<tr>
<td align="center" width="33%" valign="top"><img src="screen-1-accueil.png" width="230" alt="Accueil"><br><b>Ta journée d'un coup d'œil</b><br><sub>L'accueil réunit tes tâches du jour, les derniers fichiers reçus et des raccourcis pour envoyer, écrire ou ajouter une tâche.</sub></td>
<td align="center" width="33%" valign="top"><img src="screen-2-transferts.png" width="230" alt="Transferts"><br><b>Envoie n'importe quoi</b><br><sub>Dépose ou choisis tes fichiers (tous formats, jusqu'à 50 Mo), ou envoie un simple texte ou un lien. Tes appareils sont en haut, avec leurs envois.</sub></td>
<td align="center" width="33%" valign="top"><img src="screen-3-lecteur.png" width="230" alt="Historique et lecteur"><br><b>Historique et lecteur</b><br><sub>Dossiers, filtres et recherche. Les sons se lisent avec leur forme d'onde, à la suite, et se pilotent depuis l'écran verrouillé.</sub></td>
</tr>
<tr>
<td align="center" valign="top"><img src="screen-4-taches.png" width="230" alt="Tâches"><br><b>Organise ta journée</b><br><sub>Une to-do avec échéances (aujourd'hui, demain, une date), rangée en En retard / Aujourd'hui / Plus tard, synchronisée partout.</sub></td>
<td align="center" valign="top"><img src="screen-5-appareils.png" width="230" alt="Tes appareils"><br><b>Tous tes appareils</b><br><sub>iPhone, iPad, Mac, PC, Android : ajoute-les avec leur nom, et chaque envoi indique d'où il vient.</sub></td>
<td align="center" valign="top"><img src="screen-6-notification.png" width="230" alt="Notification"><br><b>Prévenu aussitôt</b><br><sub>Quand un appareil envoie quelque chose, les autres reçoivent une notification, même verrouillés.</sub></td>
</tr>
</table>

<p align="center"><sub>Et aussi : l'appli Bus 43 en onglet, une intro animée, l'ouverture en plein écran avec sa propre icône, et l'enregistrement dans Fichiers ou Photos via le partage iOS.</sub></p>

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
