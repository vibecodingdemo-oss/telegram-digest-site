import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Адрес сайта на GitHub Pages: https://vibecodingdemo-oss.github.io/telegram-digest-site/
// Для своего домена задайте при сборке:
// SITE_URL=https://ваш-домен.рф BASE_PATH=/ npm run build
const site = process.env.SITE_URL || 'https://vibecodingdemo-oss.github.io';
const base = process.env.BASE_PATH || '/telegram-digest-site';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      // Юридические страницы пока в подготовке и закрыты от индексации.
      // Когда документы будут готовы — уберите noindex на страницах и этот фильтр.
      filter: (page) => !page.includes('/privacy/') && !page.includes('/terms/'),
    }),
  ],
  build: {
    inlineStylesheets: 'auto',
  },
});
