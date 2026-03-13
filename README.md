# Prismfly Travel Showcase

A responsive front-end implementation of the Prismfly travel showcase design using HTML, CSS, Vanilla JavaScript, and Slick Carousel.

## Overview

This project recreates the supplied desktop and mobile mockups as a polished promotional section featuring three destinations:

- Spain
- Egypt
- Portugal

The desktop experience uses a clean alternating split layout, while the mobile experience switches to a card-based carousel with pagination dots.

## Features

- Pixel-focused desktop layout matching the supplied design direction
- Responsive mobile carousel powered by Slick
- Consistent destination card styling across slides
- Reusable typography, spacing, and color variables in CSS
- Vanilla JavaScript initialization with no build step required

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- [Slick Carousel](https://kenwheeler.github.io/slick/)
- Adobe Fonts via Typekit

## Project Structure

```text
.
├── index.html
├── css/
│   └── index.css
├── js/
│   └── index.js
└── assets/
    ├── image1.png
    ├── image2.png
    └── image3.png
```

## Responsive Behavior

### Desktop

- Three stacked destination rows
- Alternating image and content alignment
- Edge-to-edge image blocks within each row

### Mobile

- Single-card carousel
- Fixed outer gutters for consistent spacing
- Shared card height across slides for a stable carousel experience

## How to Run

You can open `index.html` directly in a browser, but a local server is recommended so external assets and carousel behavior load more reliably.

### Option 1: Python server

```bash
python3 -m http.server 4173
```

Then open:

```text
http://localhost:4173
```

### Option 2: VS Code / Cursor Live Server

Run the project with any local static server and open the generated local URL.

## Notes

- The mobile carousel is initialized only on small screens.
- Desktop and mobile layouts are intentionally separated so each view can closely follow the design.
- Styling is organized to keep desktop adjustments isolated from mobile behavior.

## Credits

Design reference provided as part of the Prismfly front-end assessment.
