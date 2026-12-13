# dilo


## Aperçu

| | |
|---|---|
| ![Connexion](screens/dilo-01.png) | ![Accueil](screens/dilo-02.png) |
| ![Historique](screens/dilo-03.png) | ![Envoi](screens/dilo-04.png) |
| ![Choix de l'iPhone](screens/dilo-05.png) | |

Les captures brutes au format iPhone sont dans le dossier [`screens/`](screens/).

Appli perso pour envoyer des fichiers entre mes deux iPhone, avec historique.
Hébergée gratuitement sur GitHub Pages, fichiers stockés sur Supabase (offre gratuite).

## Installation (≈ 15 min, une seule fois)

### 1. Supabase (le stockage)
1. Crée un compte gratuit sur https://supabase.com → **New project** (nom : `relais`, région : Paris / Europe).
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
