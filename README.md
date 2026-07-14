# EventLoc

Projet statique de réservation de matériel événementiel. Il fonctionne uniquement avec HTML, CSS, JavaScript natif et le stockage `localStorage` du navigateur.

## Lancer le projet

Ouvrez `index.html` dans un navigateur moderne. Pour un comportement optimal des modules JavaScript, utilisez l’aperçu via un petit serveur statique de votre éditeur (par exemple Live Server).

## Organisation

- `index.html` : page d’accueil.
- `pages/` : pages indépendantes de connexion, inscription, catalogue, profil, publication et réservations.
- `css/base.css` : styles partagés ; les autres fichiers CSS sont dédiés aux écrans catalogue, accueil et profil.
- `js/storage.js` : unique accès au `localStorage` et données de démonstration.
- `js/auth.js`, `js/session.js` : inscription, connexion, session, déconnexion et protection des pages privées.
- `js/catalog.js`, `js/publish.js`, `js/reservation.js` : catalogue, publications et processus de réservation.
- `js/profile.js`, `js/my-items.js`, `js/my-reservations.js` : espace personnel, suppression de publications et annulation de réservation.

Les mots de passe sont stockés en clair uniquement pour la démonstration front-end. Ce fonctionnement n’est pas adapté à une mise en production.
