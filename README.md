# Glub Browser documentation

This repository contains the public documentation site for
[Glub Browser](https://github.com/Glub-Corporation/glub-browser-releases), built
with [Astro Starlight](https://starlight.astro.build/).

## Local development

```powershell
npm install
npm run dev
```

## Pictures

Put a picture in `src/assets` and show it with `src/components/Shot.astro`, which keeps it inside the text
column and makes the smaller sizes. The pictures of Glub come from `selftest pictures` in the application
repository: 1280 by 800 at double resolution, saved as WebP.

## Validation

```powershell
npm run check
npm run build
```

Pushes to `main` deploy automatically to
[`glub-corporation.github.io/glub-browser-docs`](https://glub-corporation.github.io/glub-browser-docs/).

The Glub Browser application source is maintained in a separate private repository.
