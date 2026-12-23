import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Основной домен сайта: https://vyzhimkabot.site/
// Для превью в подпапке GitHub: SITE_URL=https://vibecodingdemo-oss.github.io BASE_PATH=/telegram-digest-site npm run build
const site = process.env.SITE_URL || 'https://vyzhimkabot.site';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      // Юридические страницы пока в подготовке и закрыты от индексации.
      // Когда документы будут готовы — уберите noindex на страницах и этот фильтр.
      filter: (page) =>
        !page.includes('/privacy/') && !page.includes('/terms/') && !page.includes('/404'),
    }),
  ],
  build: {
    inlineStylesheets: 'auto',
  },
});
