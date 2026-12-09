# Didar Zhagypar's portfolio

A static portfolio in Kazakh, Russian, and English, built with HTML, CSS, and vanilla JavaScript.

## Local preview

From the project directory, run:

```sh
python -m http.server 8000 --directory site
```

Open http://localhost:8000/. Add `?lang=kk`, `?lang=ru`, or `?lang=en` for a direct language link. A supported URL value takes priority over a saved preference and the Russian default.

## InfinityFree

Upload `index.html` and the `assets/`, `css/`, and `js/` directories to the subdomain's `htdocs/`, retaining their directory names. After the certificate is active, test the result over HTTPS. Source documentation stays in Git.

The core implementation was adapted from the draft supplied for this task. The site uses system fonts, a draft favicon recoloured for this portfolio, and an original monogram set in CSS. It has no package dependencies, build step, remote assets, or analytics.
