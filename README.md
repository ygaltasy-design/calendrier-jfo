# Calendrier de travail JFO — calendriers par rôle

Calendrier public disponible via GitHub Pages :
https://ygaltasy-design.github.io/calendrier-jfo/

## Calendriers par rôle

En haut de la page, le sélecteur **Calendrier par rôle** affiche :

- **Tous les rôles · Vue générale** : l’ensemble des tâches, échéances et indicateurs ;
- **JFO** (Junior Finance Officer), **HOP** (*Head of Programme*, Chef de Programme), **Admin Officer** ;
- les autres rôles ajoutés ultérieurement par le Chef de Programme.

La sélection filtre le diagramme de Gantt, les statistiques, la vue hebdomadaire et les demandes attribuées au rôle. Les anciennes tâches `CP` (Chef de Programme) apparaissent maintenant dans le calendrier **HOP**, sans migration des données. Les tâches `BOTH` (« JFO et Chef ») restent visibles à la fois dans les calendriers **JFO** et **HOP**.

Le propriétaire dispose des boutons **Ajouter un rôle** et **Ajouter une mission**. Quand un rôle personnalisé est sélectionné, les boutons **Modifier le rôle** et **Supprimer le rôle** apparaissent. Les rôles de base JFO, HOP et Admin Officer restent fixes ; la suppression est bloquée tant que des tâches ou demandes utilisent le rôle. Le rôle désigne le responsable de la tâche ; la mission désigne le domaine du contrat (six missions initiales, extensibles).

## Gestion des rôles et missions

Les nouvelles fiches sont créées dans la collection **`plan` déjà existante**, avec `recordType: "responsibility"` pour un rôle et `recordType: "mission"` pour une mission. Ces fiches sont exclues des tâches affichées ; elles alimentent seulement les menus déroulants. Modifier le nom d’un rôle personnalisé conserve son identifiant, les tâches et les demandes existantes. Pour supprimer un rôle, il faut réattribuer ses tâches et demandes, puis confirmer la suppression. Aucune nouvelle collection ni modification de règle Firebase n’est nécessaire.

## Accès et demandes

- Consultation du calendrier : **publique**.
- Demande et mise à jour d’avancement : tout utilisateur connecté avec Google, dont Pax et Laetitia.
- Modification du plan, décision sur une demande, création de rôle ou de mission : **Chef de Programme seul** (`ygaltasy@gmail.com`).

Les demandes sont associées à un rôle dans le champ `why` existant, au moyen d’un marqueur `[ROLE=identifiant]` non affiché dans l’interface. Les demandes anciennes sans rôle restent consultables dans la vue générale. Les tâches gardent les champs existants `owner` (rôle responsable) et `mission` (domaine).

## Publication

Site statique `index.html` hébergé par GitHub Pages sur `main`. Une mise à jour GitHub suffit. Cette modification ne crée aucun accès nominatif, ne modifie pas les règles et ne purge aucune donnée existante.
