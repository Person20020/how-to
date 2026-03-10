// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

// https://astro.build/config
export default defineConfig({
  integrations: [
    starlight({
      title: "How To",
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/person20020/how-to",
        },
      ],
      sidebar: [
        {
          label: "Guides",
          autogenerate: { directory: "guides" },
        },
      ],
      customCss: ["./src/styles/global.css"],
      favicon: "/favicon.png",
      head: [
        {
          tag: "script",
          attrs: {
            async: true,
            src: process.env.PLAUSIBLE_SRC || "",
            "data-domain": process.env.DOMAIN_NAME || "",
          },
        },
        {
          tag: "script",
          content: `window.plausible = window.plausible || function() { (window.plausible.q = window.plausible.q || []).push(arguments) }`,
        },
      ],
    }),
  ],
});
