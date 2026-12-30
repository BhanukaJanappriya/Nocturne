# Nocturne

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-16265A?style=flat-square)
![JavaScript](https://img.shields.io/badge/JavaScript-F4A81D?style=flat-square&logo=javascript&logoColor=black)
![Canvas 2D](https://img.shields.io/badge/Canvas-2D-0C1736?style=flat-square)
![Web Audio API](https://img.shields.io/badge/Web_Audio-API-0C1736?style=flat-square)
![No build step](https://img.shields.io/badge/build-none-2E7D32?style=flat-square)
![License](https://img.shields.io/badge/license-All_rights_reserved-B71C1C?style=flat-square)

An interactive portrait of the great horned owl, built live in the browser from hundreds of drawn feathers. No frameworks, no dependencies and no build step.

![The Nocturne owl in front of the giant word OWL](docs/hero.png)

## Features

- **An owl that looks back.** Its head follows the pointer, its pupils widen as the pointer comes closer, and it blinks now and then.
- **Wings on scroll.** A pinned scene lifts the title away and opens the wings across the screen. Scrolling back folds them again.
- **Feather close-up.** Three buttons move a magnifier to the comb, the velvet and the fringe.
- **Wingbeat sounds.** A loud pigeon and a nearly silent owl, both simulated with the Web Audio API.
- **Giant eye.** A slider from noon to midnight opens the pupil.
- **About us.** A separate view at `#about` that works with the browser's back button.
- **Responsive and accessible.** Layouts for desktop, tablet and phone, labelled controls, and a still scene for visitors who prefer reduced motion.

![The owl with its wings open](docs/wings.png)

## Getting started

```bash
git clone https://github.com/BhanukaJanappriya/Nocturne.git
cd Nocturne
python -m http.server 8000
```

Then visit <http://localhost:8000>. Opening `index.html` directly in a browser works too.

## Project structure

```text
Nocturne/
├── index.html    Page structure and copy
├── styles.css    Layout, colour and responsive rules
├── main.js       Owl, feathers, sound, eye and navigation
├── docs/         README screenshots
└── images/       Portraits and optional photos (add your files here)
```

## Images

The page looks for these files in `images/`.

| File | Required | Used for |
| --- | --- | --- |
| `profile.jpg` | Yes | Portrait of Bhanuka Janappriya on the About us page |
| `cofounder.jpg` | Yes | Portrait of Sanuji Dewmini on the About us page |
| `owl.png` | No | Photo to use in place of the drawn owl |
| `feather.png` | No | Photo to use in place of the drawn flight feathers |

If you add `owl.png`, set `data-eyes` on `#owl-photo` in `index.html` to the left eye x and y, right eye x and y, and iris radius. Give x and the radius as fractions of the picture's width, and y as a fraction of its height.

## Team

- **Bhanuka Janappriya**, Founder, CEO and AI engineer
- **Sanuji Dewmini**, Co-founder, data engineer and financial manager

## License

© 2026 IdeaBloomLab. All rights reserved. The design, code, text and images may not be copied, resold or reused without written permission from IdeaBloomLab.
