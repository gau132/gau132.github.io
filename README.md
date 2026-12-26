# GAU.LAB — Hau-Je Gau Portfolio

Personal engineering, HCI, and industrial design portfolio for **高浩哲 (Hau-Je Gau)**, built for GitHub Pages (`https://gau132.github.io/personal_page/`).

## Architecture

- **Zero-build static ES modules**: runs directly on GitHub Pages from `main` branch root `/` with zero bundler friction.
- **Design System (`styles/tokens.css`, `styles/layout.css`, `styles/components.css`)**: cool architectural stone ground (`#F0F1F3`), gallery white specimen surfaces (`#FFFFFF`), single precision cobalt focal accent (`#1D4ED8`), and strict 2-font / 3-size body typography discipline.
- **Interactive Research-Visuals SVG Charts (`js/charts.js`)**: subtractive vector charts plotting verified benchmark data for Parallel CG (`CUDA / AVX2 / MPI+OpenMP`), EdgeAI (`MobileNetV2 / Llama-3.2-1B torch.compile`), Boost.Asio networking, and HCI experimental pipelines.
- **Extensible Data Layer (`data/projects.js`, `data/profile.js`)**: add future works from another machine without modifying layout code. See [`ADDING_PROJECTS.md`](./ADDING_PROJECTS.md).

## Local Preview

```bash
python -m http.server 8080
# Open http://localhost:8080
```
