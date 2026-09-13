# Angular 21 - Prosit 1 + 2 + 3 + 4

Un seul projet progressif et volontairement simple.

## Prosit 1 - Notion de composant
La page reste découpée en composants : Header, Navbar, UserProfile, FriendsList, Notifications et Footer.

## Prosit 2 - Data-binding et Signals
Dans `ConferenceDetailComponent` :
- `signal()` pour les données ;
- `{{ }}` pour l'interpolation ;
- `[value]` pour le property binding ;
- `(input)` et `(click)` pour l'event binding ;
- `@if` pour l'affichage conditionnel.

## Prosit 3 - Directives, contrôle de flux natif et pipes
Dans `ConferenceList` :
- liste des conférences à venir ;
- les anciennes conférences sont filtrées ;
- `@if` affiche un message si la liste est vide ;
- `@for` parcourt la liste ;
- pipe `uppercase` pour le titre ;
- pipe `date` pour la date ;
- `[ngClass]` change la couleur du bouton : vert, orange ou rouge.

Les attributs utilisés sont exactement :
`title`, `description`, `date`, `place`, `maxParticipants`, `nbParticipants`.

## Prosit 4 - Communication entre composants imbriqués
`ConferenceList` est le composant parent et `ConferenceDetail` est son enfant.

Quand on clique sur une conférence :
1. `ConferenceList` enregistre la conférence choisie dans `conferenceSelectionnee` ;
2. le HTML transmet cette valeur avec `[conference]` ;
3. `ConferenceDetail` la reçoit avec `@Input()` ;
4. le détail est mis à jour automatiquement.

## Lancer le projet
```bash
npm install
npm start
```
