import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

const repository = "https://github.com/Glub-Corporation/glub-browser-docs";
const releases =
  "https://github.com/Glub-Corporation/glub-browser-releases/releases";

export default defineConfig({
  site: "https://glub-corporation.github.io",
  base: "/glub-browser-docs",
  trailingSlash: "always",
  integrations: [
    starlight({
      title: "Glub Browser",
      description:
        "Documentation for Glub Browser, a small keyboard-first spatial browser for Windows.",
      logo: {
        src: "./src/assets/glub-icon.png",
      },
      favicon: "/favicon.png",
      customCss: ["./src/styles/custom.css"],
      head: [
        {
          tag: "script",
          content:
            "try{if(!localStorage.getItem('starlight-theme'))localStorage.setItem('starlight-theme','dark')}catch{}",
        },
      ],
      social: [
        {
          icon: "github",
          label: "Glub Browser releases",
          href: releases,
        },
      ],
      editLink: {
        baseUrl: `${repository}/edit/main/`,
      },
      lastUpdated: true,
      sidebar: [
        {
          label: "Start here",
          items: [
            { label: "Welcome to Glub", slug: "index" },
            { label: "Install on Windows", slug: "getting-started/install" },
            {
              label: "Five-minute tour",
              slug: "getting-started/five-minute-tour",
            },
          ],
        },
        {
          label: "Core concepts",
          items: [
            {
              label: "Spatial browsing",
              slug: "concepts/spatial-browsing",
            },
            {
              label: "Workspaces and Stash",
              slug: "concepts/workspaces-and-stash",
            },
          ],
        },
        {
          label: "Guides",
          items: [
            {
              label: "Open Page Control",
              slug: "guides/open-page-control",
            },
            { label: "History Map", slug: "guides/history-map" },
          ],
        },
        {
          label: "Browser essentials",
          items: [
            {
              label: "Make Glub your browser",
              slug: "features/make-glub-your-browser",
            },
            { label: "Themes", slug: "features/themes" },
            {
              label: "Ads, permissions and passwords",
              slug: "features/site-controls-and-passwords",
            },
            { label: "Downloads", slug: "features/downloads" },
            {
              label: "Reader, sound and memory",
              slug: "features/reader-sound-and-memory",
            },
          ],
        },
        {
          label: "Reference",
          items: [
            { label: "Keyboard commands", slug: "reference/keyboard" },
            {
              label: "Privacy and data",
              slug: "reference/privacy-and-data",
            },
            {
              label: "Troubleshooting",
              slug: "reference/troubleshooting",
            },
          ],
        },
        {
          label: "About",
          items: [
            { label: "Preview status", slug: "about/preview-status" },
            {
              label: "Download Glub",
              link: releases,
              attrs: { target: "_blank" },
            },
          ],
        },
      ],
    }),
  ],
});
