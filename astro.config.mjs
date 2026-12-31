import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://muhammadeahtesham.github.io',
  trailingSlash: 'always',
  i18n: {
    // English lives at "/", German at "/de/".
    defaultLocale: 'en',
    locales: ['en', 'de'],
    routing: { prefixDefaultLocale: false },
  },
  // Adds a Content-Security-Policy to every built page (not active in dev).
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'none'",
      ],
    },
  },
  // Shiki needs inline styles, which the policy above blocks. Code blocks are styled in global.css.
  markdown: { syntaxHighlight: false },
  vite: {
    plugins: [tailwindcss()],
    // Keep small font files as files; the policy above blocks data: fonts.
    build: { assetsInlineLimit: 0 },
  },
});
