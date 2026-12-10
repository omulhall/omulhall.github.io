// @ts-check

import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { defineConfig, fontProviders } from "astro/config";

import svelte from "@astrojs/svelte";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
    site: "https://example.com",
    integrations: [mdx(), sitemap(), svelte()],

    fonts: [
        {
            provider: fontProviders.google(),
            name: "Libre Baskerville",
            cssVariable: "--font-libre-baskerville",
            fallbacks: ["serif"],
            options: {},
        },
        {
            provider: fontProviders.google(),
            name: "PT Sans",
            cssVariable: "--font-pt-sans",
            fallbacks: ["sans-serif"],
            options: {},
        },
    ],

    vite: {
        plugins: [tailwindcss()],
    },
});
