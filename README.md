# Courto — Marketing Site

The public landing page for **Courto**, a mobile platform for booking sports fields (football, padel, tennis, basketball, and more). This repo is the bilingual (Arabic/English) marketing site: it introduces the player and field-owner apps, links to the App Store / Play Store, and captures leads from facility owners who want to list their fields.

**Live site:** [courto.ly](https://courto.ly)

![Courto hero section](public/images/courtoDefaultHeaderEn.jpg)

## Features

- **Bilingual, RTL-aware UI** — full Arabic/English toggle with automatic `dir` switching, not just mirrored CSS
- **Two product tracks** — a "for players" section (the Courto app) and a "for field owners" section (Courto Manager), each with its own App Store / Play Store links
- **Lead-gen form** — field owners can register their facility; submissions are sent via a formatted `mailto:` request, no backend required
- **Privacy Policy & account/data deletion pages** — `/privacy` and `/delete`, required for App Store / Play Store compliance
- **Scroll-reveal animations** and a responsive layout down to mobile, including a proper mobile nav menu

## Tech stack

- [React 19](https://react.dev/) + [React Router](https://reactrouter.com/)
- [Vite](https://vitejs.dev/) for dev/build tooling
- Plain CSS (component-scoped via inline `<style>` tags, CSS variables for theming) — no CSS framework
- [react-icons](https://react-icons.github.io/react-icons/)

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build     # production build to dist/
npm run lint      # eslint
```

## Project structure

```
src/
  App.jsx              # routes + bilingual content dictionary (ar/en)
  HomeSections/
    Hero.jsx            # landing hero
    Apps.jsx             # player app + manager app showcase
    RegisterField.jsx    # field-owner lead capture form
  Layout/
    Navbar.jsx
    Footer.jsx
  Privacy.jsx           # /privacy
  Delete.jsx            # /delete — account/data deletion requests
  hooks/
    useScrollReveal.js   # IntersectionObserver-based reveal-on-scroll
```

## Apps

| | Player app | Field owner app |
|---|---|---|
| iOS | [App Store](https://apps.apple.com/us/app/courto-%D9%83%D9%88%D8%B1%D8%AA%D9%88/id6756411738) | [App Store](https://apps.apple.com/us/app/courto-manager-%D9%85%D8%AF%D9%8A%D8%B1-%D9%83%D9%88%D8%B1%D8%AA%D9%88/id6756442373) |
| Android | [Play Store](https://play.google.com/store/apps/details?id=ly.courto.user) | [Play Store](https://play.google.com/store/apps/details?id=ly.courto.client) |

This frontend is one piece of the wider Courto product, which also includes a Node.js/Express backend, a SvelteKit admin dashboard, and native mobile apps (Flutter) for players and field owners.
