import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE, withBase } from '../config';

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://example.com');
  const home = new URL(withBase('/'), base).href;
  const about = new URL(withBase('/about/'), base).href;
  const blog = new URL(withBase('/blog/'), base).href;
  const privacy = new URL(withBase('/privacy/'), base).href;
  const terms = new URL(withBase('/terms/'), base).href;
  const bot = SITE.botUrl;

  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime()
  );

  const postsBlock =
    posts.length > 0
      ? `## Статьи блога

${posts
  .map((post) => {
    const url = new URL(withBase(`/blog/${post.id}/`), base).href;
    return `- [${post.data.h1}](${url}): ${post.data.description}`;
  })
  .join('\n')}
`
      : `## Статьи блога

Статей пока нет. Новые материалы публикуются в разделе [Блог](${blog}).
`;

  const body = `# ${SITE.name}

> Персональный Telegram-дайджест: бот раз в день присылает краткую выжимку из публичных Telegram-каналов, которые пользователь выбрал сам.

## Ключевые факты

- Формат: Telegram-бот @${SITE.botUsername} (${bot}).
- Подписка: ${SITE.priceRub} ₽ за ${SITE.periodDays} дней. Пробного периода и бесплатного тарифа нет.
- Каналы: до ${SITE.channelsPerUser} своих публичных каналов; общий лимит сервиса — ${SITE.totalChannels} разных каналов. Закрытые каналы, группы и чаты не поддерживаются.
- Доставка: раз в день, в ${SITE.scheduleTime} ${SITE.scheduleTimezone}.
- Что в дайджесте: краткие пересказы публикаций за сутки и ссылки на оригиналы, когда они доступны. Текст пересказов генерирует ИИ.
- Оплата: баланс пополняется через ЮKassa на 100, 300, 500 или 1000 ₽; подписка продлевается автоматически с баланса.
- Отмена: команда /unsubscribe или кнопка в меню; доступ сохраняется до конца оплаченного периода.

## Страницы

- [Главная](${home}): что делает сервис, пример дайджеста, тарифы и ответы на вопросы.
- [Блог](${blog}): статьи о дайджестах и чтении Telegram-каналов.
- [О проекте](${about}): что такое сервис, что получает подписчик, ограничения и связь.
- [Условия подписки](${terms}): краткое описание оплаты, продления и отмены (полная редакция документа готовится).
- [Политика конфиденциальности](${privacy}): краткое описание того, какие данные использует бот (полная редакция документа готовится).

${postsBlock}`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
