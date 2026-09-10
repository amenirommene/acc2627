# Prosit 1 - Découvrir la notion de composant - Angular 21

Projet volontairement simple et fidèle au Prosit.

## Ce que demande le Prosit
La page d'accueil contient :
- un header ;
- un menu de navigation ;
- un profil utilisateur ;
- une liste des amis ;
- une zone de notifications ;
- un footer.

La correction consiste à ne pas mettre toute l'interface dans un seul composant. Chaque partie devient un composant Angular indépendant.

## Structure

src/app/
- app.component.ts
- app.component.html
- app.component.css
- components/
  - header/
    - header.component.ts
    - header.component.html
    - header.component.css
  - navbar/
    - navbar.component.ts
    - navbar.component.html
    - navbar.component.css
  - user-profile/
    - user-profile.component.ts
    - user-profile.component.html
    - user-profile.component.css
  - friends-list/
    - friends-list.component.ts
    - friends-list.component.html
    - friends-list.component.css
  - notifications/
    - notifications.component.ts
    - notifications.component.html
    - notifications.component.css
  - footer/
    - footer.component.ts
    - footer.component.html
    - footer.component.css

## HTML principal
Le fichier `src/app/app.component.html` assemble tous les composants :

```html
<app-header></app-header>
<app-navbar></app-navbar>

<main class="container">
  <app-user-profile></app-user-profile>
  <app-friends-list></app-friends-list>
  <app-notifications></app-notifications>
</main>

<app-footer></app-footer>
```

## Lancer le projet

```bash
npm install
npm start
```

Puis ouvrir l'adresse indiquée par Angular CLI (normalement http://localhost:4200).
