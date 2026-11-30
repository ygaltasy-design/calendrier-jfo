# Calendrier de travail JFO

Calendrier public en consultation, hébergé par GitHub Pages :
https://ygaltasy-design.github.io/calendrier-jfo/

## Organisation des calendriers

- **Toutes les responsabilités · Vue générale** : affiche tous les travaux planifiés et leur avancement global.
- **Une responsabilité** : filtre les tâches, les indicateurs, la semaine et les demandes liées à ce domaine.
- Les six responsabilités initiales du contrat sont conservées.
- Le Chef de Programme peut ajouter une responsabilité en cliquant sur **Nouvelle responsabilité**. Elle apparaît ensuite dans le menu des calendriers.

La nouvelle responsabilité est enregistrée comme un document de type `responsibility` **dans la collection `plan` déjà utilisée par le calendrier**. L'affichage distingue ces documents des tâches. Aucune nouvelle collection, clé, invitation ou modification des règles de sécurité n'est nécessaire.

## Accès et demandes

Le calendrier reste lisible publiquement, sans connexion. Pax, Laetitia ou toute autre personne disposant d'un compte Google peut se connecter, soumettre une demande et signaler l'avancement d'une tâche.

Le Chef de Programme (`ygaltasy@gmail.com`) conserve seul les droits pour accepter/refuser une demande, ajouter ou modifier une tâche et créer une nouvelle responsabilité.

La catégorie choisie pour une demande est transportée dans le champ `why` déjà existant sous une notation discrète `[RESP=identifiant]`, retirée de l'affichage public du motif. Les anciennes demandes, qui n'ont pas de catégorie, restent disponibles dans la vue générale. La validation d'une demande crée une tâche dans la responsabilité choisie.

## Publication

Ce dépôt utilise déjà `index.html` et GitHub Pages sur `main`. Fusionner la branche de mise à jour dans `main` suffit à publier les nouvelles commandes. Aucun déploiement complémentaire de règles Firebase n'est prévu par cette modification.

Les données existantes sont conservées. Il n'y a ni migration destructive ni purge.
