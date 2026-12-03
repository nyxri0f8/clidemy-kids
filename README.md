# CliDemy for Kids: homepage redesign

A redesign of the [clidemy.com](https://clidemy.com/) homepage for children aged 3 to 8, built as an assignment for the Full Stack Developer Intern role at Energy Alternatives India (EAI).

The goal: a homepage that is fun, colourful and animated for kids, and still clear and easy to navigate for parents.

## What's inside

| Section | What it does |
| --- | --- |
| **Hero** | A pinned, scroll-driven 3D Earth (real NASA-style textures, clouds, atmosphere glow) that opens on **India**, with a pin on Chennai. Scrolling spins the planet and introduces the three CliDemy worlds, while glossy 3D toys (microbe, solar panel, EV) orbit and fly forward. |
| **3D crew** | Riya, Tom, Bolt the puppy and Mimi the kitten, rendered in real time on the hills. They blink, breathe, follow the cursor with their heads, and jump, twirl and say hi when tapped. |
| **Meet Riya** | A tappable bedroom: each object reveals one of Riya's five "superpowers". |
| **Miniature worlds** | Microbes, Solar City and EV Highway cards with every real episode playable in a modal (YouTube no-cookie embeds). |
| **Shorts** | Tilting phone cards for CliDemy's YouTube Shorts. |
| **Quiz** | The six real CliDemy quiz questions, with stars, confetti, animal fun facts and a "fun act" to try at home. |
| **Clean the sky** | A mini-game: tap the grumpy smoke clouds to turn them into flowers. |
| **For parents** | How it works (watch, play, do), key facts, and a newsletter sign-up. |
| **Mission + footer** | The 1 billion / 3 billion goals, and an "underground" footer with roots, pebbles and a worm. |
| **Our Story page** | A second page with scroll-revealed text, linked by a colour-curtain page transition. |

Every icon is a hand-drawn SVG (`src/components/Icons.jsx`); the site uses no emoji. Sounds are synthesised with the Web Audio API (no audio files) and can be muted from the nav. The layout is responsive for phones, tablets and desktops, and respects `prefers-reduced-motion`.

All copy, episodes, quiz questions and fun facts come from the live clidemy.com site.

## Tech stack

- **React 19** + **Vite**
- **three.js** with **@react-three/fiber** and **@react-three/drei** for the Earth and the 3D characters
- **GSAP ScrollTrigger** for the pinned scroll journey, **Lenis** for smooth scrolling
- **Framer Motion** for UI animation and page transitions
- **React Router** for the two pages

## Run it locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build
```

## Project structure

```
src/
  App.jsx            routes, smooth scroll, page transitions
  data.js            content: worlds, episodes, shorts, quiz, traits
  journey.js         shared scroll state between GSAP and the 3D scene
  sound.js           Web Audio sound effects + mute
  components/
    Hero.jsx         pinned scroll hero
    EarthScene.jsx   3D Earth + orbiting toys (lazy-loaded)
    HeroCrew.jsx     3D characters on the hills (lazy-loaded)
    Icons.jsx        SVG icon set
    ...              one component + CSS file per section
  pages/
    Home.jsx, Story.jsx
public/
  tex/               Earth textures (from the three.js examples)
  img/               CliDemy logo and world banners
```

## Notes

- The newsletter form posts to `/api/subscribe`. There is no backend for it in this submission, so it falls back to a friendly "email us" message. It's ready to connect to a real mailing-list endpoint.
- Earth textures are from the [three.js examples](https://github.com/mrdoob/three.js/tree/dev/examples/textures/planets). CliDemy name, logo, characters and content belong to CliDemy / Energy Alternatives India.
