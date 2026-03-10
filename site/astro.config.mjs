// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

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
        {
          tag: "script",
          content: `
            document.addEventListener('DOMContentLoaded', function() {
              document.querySelectorAll('a[href^="http"]').forEach(link => {
                if (!link.href.startsWith(window.location.origin)) {
                  link.setAttribute('target', '_blank');
                  link.setAttribute('rel', 'noopener noreferrer');
                }
              });
            });
        `,
        },
      ],
    }),
  ],
});
