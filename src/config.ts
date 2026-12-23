export const SITE = {
  // Временное название без бренда. Замените, когда утвердите название сервиса.
  name: 'Дайджест',
  // Домен для canonical, Open Graph, sitemap и llms.txt задаётся переменной
  // окружения SITE_URL при сборке (см. astro.config.mjs).

  botUsername: 'summary_123_test_demo_bot',
  botUrl: 'https://t.me/summary_123_test_demo_bot',

  priceRub: 299,
  periodDays: 30,
  channelsPerUser: 10,
  totalChannels: 50,
  topupPresets: [100, 300, 500, 1000],
  scheduleTime: '09:00',
  scheduleTimezone: 'по Москве',

  // Номер счётчика Яндекс Метрики. 0 — счётчик не подключается.
  // По умолчанию используется счётчик 115425741; можно переопределить через PUBLIC_YM_ID.
  metrikaId: Number(import.meta.env.PUBLIC_YM_ID || 115425741),
} as const;

export const BASE_URL = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

// Собирает путь с учётом подпапки сайта на GitHub Pages.
// withBase('/#pricing') → '/telegram-digest-site/#pricing'
export function withBase(path: string): string {
  return `${BASE_URL}${path.replace(/^\/+/, '')}`;
}

export const BOT_START_URL = `${SITE.botUrl}?start=site`;

// Ссылка на бота с UTM-метками: utm_source=blog, utm_campaign=blog/<адрес-статьи>.
export function botUrlWithUtm(source: string, campaign: string): string {
  const url = new URL(BOT_START_URL);
  url.searchParams.set('utm_source', source);
  url.searchParams.set('utm_campaign', campaign);
  return url.toString();
}
