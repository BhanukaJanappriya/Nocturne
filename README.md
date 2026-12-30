<div align="center">

# Nocturne

**An interactive portrait of the great horned owl.**

It watches your pointer, opens its wings as you scroll and shows how an owl flies without a sound.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-16265A?style=for-the-badge)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

![Canvas 2D](https://img.shields.io/badge/Canvas-2D-0C1736?style=flat-square)
![Web Audio API](https://img.shields.io/badge/Web_Audio-API-0C1736?style=flat-square)
![Dependencies](https://img.shields.io/badge/dependencies-none-2E7D32?style=flat-square)
![Build](https://img.shields.io/badge/build_step-none-2E7D32?style=flat-square)
![Responsive](https://img.shields.io/badge/layout-responsive-F4A81D?style=flat-square)
![Reduced motion](https://img.shields.io/badge/reduced_motion-supported-F4A81D?style=flat-square)
![License](https://img.shields.io/badge/license-All_rights_reserved-B71C1C?style=flat-square)
![Last commit](https://img.shields.io/github/last-commit/BhanukaJanappriya/Nocturne?style=flat-square)

[Features](#features) · [Screenshots](#screenshots) · [Getting started](#getting-started) · [Images](#images) · [Team](#team) · [License](#license)

<img src="docs/hero.jpg" alt="The Nocturne owl in front of the giant word OWL" width="100%">

</div>

## Features

| | What it does |
| --- | --- |
| **Living eyes** | The pupils widen as the pointer comes closer, and the owl blinks now and then. |
| **Wings on scroll** | A pinned scene lifts the title away and opens wings made of drawn feathers. Scrolling back folds them again. |
| **Feather close-up** | Three buttons move a magnifier to the comb, the velvet and the fringe. |
| **Wingbeat sounds** | A loud pigeon and a nearly silent owl, both simulated in the browser. |
| **Giant eye** | A slider from noon to midnight opens the pupil. |
| **About us** | A separate view at `#about` that works with the browser's back button. |
| **Reduced motion** | The scene stands still and all text stays readable for visitors who prefer less movement. |

## Screenshots

### Silence, engineered

<img src="docs/wings.jpg" alt="The owl with its wings open across the screen" width="100%">

### Explore the details

| Feather | Sound | Eyes |
| :---: | :---: | :---: |
| <img src="docs/feather.jpg" alt="A magnifier over the comb of an owl feather"> | <img src="docs/sound.jpg" alt="Waveforms of a pigeon and an owl wingbeat"> | <img src="docs/eyes.jpg" alt="A giant amber eye beside the light slider"> |

### On a phone

| Hero | Wings | Feather |
| :---: | :---: | :---: |
| <img src="docs/mobile-hero.jpg" alt="The owl below a tall title on a phone" width="240"> | <img src="docs/mobile-wings.jpg" alt="The open wings on a phone" width="240"> | <img src="docs/mobile-feather.jpg" alt="The feather section on a phone" width="240"> |

### About us

<img src="docs/about.jpg" alt="The About us page with portraits of the two founders" width="100%">

## Built with

- **HTML and CSS** for the page, the responsive layout and the pinned scroll scene
- **Canvas 2D** for the wings, feathers, eyes, night sky and forest
- **Web Audio API** for the simulated wingbeats
- **Google Fonts** for Dela Gothic One and Albert Sans

Everything runs in plain JavaScript, with no framework and no packages to install.

## Getting started

```bash
git clone https://github.com/BhanukaJanappriya/Nocturne.git
cd Nocturne
python -m http.server 8000
```

Then visit <http://localhost:8000>. Any static file server works.

## Project structure

```text
Nocturne/
├── index.html    Page structure and copy
├── styles.css    Layout, colour and responsive rules
├── main.js       Scene, feathers, sound, eye and navigation
├── images/       Owl photo and team portraits
└── docs/         README screenshots
```

## Images

| File in `images/` | Used for |
| --- | --- |
| `owl.png` | The owl in the main scene. The eyes are drawn live on top of it. |
| `profile.jpg` | Portrait of Bhanuka Janappriya |
| `cofounder.jpg` | Portrait of Sanuji Dewmini |
| `feather.png` | Optional photo to replace the drawn flight feathers. Not included. |

Without `owl.png`, the page draws the whole owl from feathers in code, and its head turns to follow the pointer.

To use a different owl photo, update `data-eyes` on `#owl-photo` in `index.html`:

```text
left eye x, left eye y, right eye x, right eye y, iris radius
```

Separate the values with spaces. Give x and the radius as fractions of the picture's width, and y as a fraction of its height.

## Team

| Name | Role |
| --- | --- |
| **Bhanuka Janappriya** | Founder, CEO and AI engineer |
| **Sanuji Dewmini** | Co-founder, data engineer and financial manager |

## License

© 2026 IdeaBloomLab. All rights reserved.

The design, code, text and images may not be copied, resold or reused without written permission from IdeaBloomLab.
