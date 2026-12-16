# Fahad Ullah – Portfolio (Next.js + Tailwind CSS v4)

A gallery-wall portfolio: framed posters link to LinkedIn, GitHub, projects and contact, with a live wall clock and a lamp you can switch off.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Where things live

| Path | What it is |
| --- | --- |
| `data/profile.js` | **Edit this first**: your links, email, skills, about text and projects |
| `app/page.js` | Home page: the wall |
| `app/projects/page.js` | `/projects` page; project posters link to it (`/projects#project-one`) |
| `app/layout.js` | Fonts, metadata |
| `app/globals.css` | Tailwind import, colors and fonts (`@theme`), the `wide:` landscape variant |
| `components/Scene.jsx` | Puts the whole wall together; the lamp toggles dark mode for the whole site |
| `components/posters.jsx` | One component per framed poster |
| `components/icons.jsx` | LinkedIn logo, GitHub mark and the painting artwork |
| `components/furniture.jsx` | Floor, sideboard, plant, lamp, books, bookshelf, sofa |
| `components/Clock.jsx` | Live analog clock |
| `components/Frame.jsx`, `components/type.jsx` | Shared frame and text styles |
| `lib/layout.js` | Position helpers |

## Moving things around

Each poster and piece of furniture has two positions in percent of the scene, for example
`pos={[[17.12, 12.37, 16.71, 12.52], [18.5, 7, 9, 22]]}` means
`[portrait: left, top, width, height]` then `[wide desktop: left, top, width, height]`.

## Deploy

Push to GitHub and import the repo on Vercel.
