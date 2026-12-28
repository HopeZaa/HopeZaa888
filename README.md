# HopeZaa ADS

[Sirawich Roopngam (HopeZaa)](https://github.com/HopeZaa)'s portfolio presents projects through an ad portal. It uses HTML, CSS, and JavaScript, with animated GIF banners and locally hosted Kanit and Russo One fonts.

## Run locally

From the repository root, run the following command with Python 3 and open [http://127.0.0.1:4173](http://127.0.0.1:4173).

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

You can also open `index.html` directly from Finder.

## Deploy

Publish `index.html` and the `assets/` directory to your static host. Place `index.html` at the site root.

## Edit banners and ad spaces

- Project and profile GIFs are in `assets/banners/animated/`. Their still images are in `assets/banners/` and appear when reduced motion is enabled or when a visitor selects **Pause banners**.
- Edit the `href` of the appropriate `<a class="banner">` in `index.html`. The NeuroTap banner and its link are defined in `assets/site.js`. Banner links open in a new tab.
- To fill an ad slot, add an image with descriptive alt text inside its `.ad__space` in `index.html` and remove `aria-hidden` from the slot. Set the aspect ratio with `--ad-ratio` in `assets/styles.css`.
- The floating ads use 120 × 360 side banners and a 600 × 90 bottom banner. Visitors can dismiss each ad individually with its × button. Dismissed ads reappear on reload.

## Maintainer

<a href="https://github.com/HopeZaa"><img src="https://avatars.githubusercontent.com/u/123790678?s=64&amp;v=4" width="32" height="32" alt=""> @HopeZaa</a>
