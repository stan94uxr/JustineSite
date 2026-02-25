# AGENTS.md

## Cursor Cloud specific instructions

This is a zero-dependency static website (HTML/CSS/JS only). There is no package manager, build system, or backend.

### Running the site

Serve the files with any static HTTP server, e.g.:

```
python3 -m http.server 8080
```

Then open `http://localhost:8080` in Chrome.

### Key notes

- No linter, test framework, or build step exists in this project. Validation is done by serving and visually inspecting in a browser.
- Google Fonts are loaded from CDN; the site works without network access by falling back to system fonts (`system-ui`, `Georgia`).
- JavaScript features (scroll-reveal animations, counter animations, parallax, mobile menu, cursor follower) require serving over HTTP rather than opening the HTML file directly, due to browser security policies.
