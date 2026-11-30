# Calendrier de travail JFO

Calendrier public en consultation. Le compte Google **ygaltasy@gmail.com** reste seul Chef de Programme. Les autres participants (dont Pax et Laetitia) soumettent des demandes et mettent à jour l'avancement, sans droit de modifier le plan ni d'approuver.

## Hébergement

Le fichier `index.html` est une page statique compatible avec GitHub Pages. Dans GitHub : **Settings → Pages → Deploy from a branch → main / (root)**. URL prévue : `https://ygaltasy-design.github.io/calendrier-jfo/`.

## Configuration requise dans Firebase

1. Dans Firebase Authentication → Sign-in method, activer **Google**.
2. Dans Authentication → Settings → Authorized domains, ajouter `ygaltasy-design.github.io` (si pas déjà présent).
3. Dans Firestore → Rules, remplacer les anciennes règles (fournies par Ygal) par le contenu du fichier complet `firestore.rules`, puis cliquer sur **Publier**. Cette version conserve l'accès antérieur aux autres collections, mais exclut explicitement `jfo_calendar` de la règle générale. Si les règles en production ont changé entre-temps, comparer d'abord les deux versions.
4. Tester : visiteur anonyme peut consulter `/jfo_calendar/v1/plan`; participant **invité** peut soumettre une demande ; seul `ygaltasy@gmail.com` peut créer et modifier les tâches ou prendre une décision.

Le projet Firebase ciblé est `gestionpax-d9f5d`. La configuration du SDK Web est publique par conception et ne contient **aucune** clé privée d'administration.

## Structure Firestore

- `jfo_calendar/v1/plan`: tâches du programme, visibles publiquement.
- `jfo_calendar/v1/progress`: avancement, visible publiquement et modifiable par les membres connectés.
- `jfo_calendar/v1/requests`: demandes, visibles par les membres connectés.
- `jfo_calendar/v1/decisions`: décisions réservées au Chef de Programme.
- `jfo_calendar/v1/log`: journal consultable par les participants invités.
- `jfo_calendar/v1/invitations`: invitations privées, consultables par le Chef de Programme et individuellement par chaque participant.

**Attention :** les données précédemment enregistrées dans l'environnement Claude ne migrent pas automatiquement vers Firestore. Export ou ressaisie nécessaire pour les conserver.

**Attention :** tant que les nouvelles règles Firestore ne sont pas publiées, les anciennes règles autorisent toujours n'importe quel utilisateur authentifié à modifier les documents du calendrier. Le masquage des boutons seul ne protège pas les données.


## Ajout de Laetitia — séquence sans interruption pour Pax

Laetitia Manzanza doit pouvoir soumettre des demandes comme Pax ; elle ne peut ni inscrire des tâches approuvées directement au calendrier ni prendre des décisions à la place du Chef de Programme.

**Ne pas publier le fichier de règles sans avoir créé les deux invitations.** Cette branche est une préparation : GitHub Pages et les règles Firebase sont distincts. Le projet Firebase du calendrier est `gestionpax-d9f5d`, pas celui de NDK-OPS.

1. Dans **Firebase Console → Firestore Database → Data** du projet `gestionpax-d9f5d`, créer si nécessaire la structure `jfo_calendar / v1 / invitations`. Les deux documents ont pour ID **l'adresse Google exacte** de chaque personne. Faire cela depuis la console du propriétaire, sans publier les emails dans le dépôt GitHub public.
2. Pour **Pax Justine Ahon**, créer `jfo_calendar/v1/invitations/{email-de-Pax}` avec : `email` (string) = email exact, `displayName` (string) = `Pax Justine Ahon`, `role` (string) = `participant`, `active` (boolean) = `true`, `at` (number) = horodatage millisecondes.
3. Pour **Laetitia Manzanza**, créer `jfo_calendar/v1/invitations/{email-de-Laetitia}` avec les mêmes champs, son adresse Google exacte et son nom.
4. **Comparer** les règles Firestore actuellement publiées avec ce fichier (notamment la règle de compatibilité pour les autres collections), puis publier les nouvelles règles **après** création des invitations.
5. Tester sur deux sessions : Pax et Laetitia voient « Participant autorisé », peuvent soumettre une demande mais ne voient pas les boutons de décision ou modification des tâches. Tester qu'un autre compte Google ne peut ni lire les demandes ni les soumettre.
6. Fusionner la branche dans `main` pour publier la nouvelle interface **seulement après** validation des règles et des comptes. Dans l'onglet « Demandes », le Chef peut alors autoriser, réactiver ou révoquer une invitation.

Aucune adresse email de participant n'est codée en dur dans le site public. Une invitation peut être révoquée en plaçant `active=false` ; son historique ne doit pas être effacé.

**Important :** cette version ne se contente pas de masquer des boutons. Les règles Firestore proposées contrôlent les autorisations côté serveur, mais elles doivent être testées et publiées séparément. Le dépôt GitHub ne les déploie pas automatiquement.