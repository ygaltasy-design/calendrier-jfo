# Calendrier de travail JFO — responsabilités

Calendrier public du Chef de Programme JFO. Les données de planification sont visibles sans compte Google. Les membres de l’équipe, dont Pax et Laetitia, peuvent se connecter avec **leur propre compte Google** pour soumettre une demande et signaler l’avancement des tâches. Aucune liste nominative d’adresses Google n’est requise.

## Accès et décisions

- **Visiteur non connecté** : voit le calendrier, les échéances et l’avancement.
- **Personne connectée à Google** : soumet une demande dans la responsabilité concernée ; met à jour l’état/l’avancement d’une tâche ; lit les décisions.
- **Chef de Programme** (`ygaltasy@gmail.com`) : seul habilité à ajouter/modifier/supprimer les tâches, accepter/reporter/refuser les demandes et **créer une responsabilité**.
- Une demande acceptée est transformée en tâche du calendrier associé après décision du Chef. Les participants ne peuvent pas s’octroyer d’autorisations.
- Ne renseignez pas de secrets ni de données personnelles sensibles dans les champs publics de tâches et de notes.

## Calendriers de responsabilités

Le menu « Calendrier par responsabilité », affiché au-dessus des onglets, propose :

1. **Toutes les responsabilités · Vue générale** : toutes les tâches, avec progression globale.
2. **Une responsabilité précise** : tâches, indicateurs et vue hebdomadaire correspondant à cette responsabilité.

Les six missions du contrat JFO sont proposées par défaut. Le Chef peut cliquer sur **Nouvelle responsabilité**, saisir le nom et éventuellement une description, puis créer un calendrier supplémentaire. Les nouveaux calendriers sont stockés dans `jfo_calendar/v1/responsibilities` ; les tâches sont rattachées via leur champ `mission`. Les demandes peuvent également porter une responsabilité. Les anciennes tâches sont compatibles : leurs identifiants de mission numériques restent lisibles.

Le **Journal** reste global pour conserver la traçabilité. Les demandes anciennes sans catégorie sont accessibles dans la vue générale. La nouvelle responsabilité est publique en lecture mais créée exclusivement par le Chef.

## Hébergement

Le fichier `index.html` est une page statique compatible avec GitHub Pages :

- GitHub → Settings → Pages → Deploy from a branch → `main` → `/ (root)`
- URL : https://ygaltasy-design.github.io/calendrier-jfo/

## Mise en service sûre

1. Comparer les règles Firestore **déjà déployées** dans Firebase (projet `gestionpax-d9f5d`) avec le fichier `firestore.rules` de cette branche. Les règles déployées peuvent être différentes de celles de GitHub.
2. Déployer les règles mises à jour : elles rétablissent les autorisations générales de la version `main`, ajoutent la collection des responsabilités publiques et autorisent le champ `mission` sur les demandes.
3. Tester en navigation privée la consultation sans connexion, puis une demande avec un compte Google non propriétaire et l’ajout d’une responsabilité depuis le compte du Chef.
4. **Après** validation, fusionner la PR et publier sur GitHub Pages.

Aucune invitation Firebase nominative n’est nécessaire. Les changements sur cette branche ne sont pas encore publiés sur `main` ni appliqués à Firebase.

## Sécurité / limites

La consultation est publique, mais la soumission des demandes et les mises à jour exigent un compte Google authentifié (pour limiter l’usurpation anonyme). Les décisions et l’administration des calendriers restent réservées au Chef. Aucune migration destructive ni purge n’est prévue. Les règles doivent être contrôlées et testées avant publication en production.
