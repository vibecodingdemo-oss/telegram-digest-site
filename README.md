# Telegram Digest Site

Одностраничный лендинг Telegram-сервиса персональных ежедневных дайджестов. Сделан на [Astro](https://astro.build/): без лишнего JavaScript, только разметка, стили, две картинки и небольшой скрипт аналитики.

Сайт опубликован на GitHub Pages: https://vibecodingdemo-oss.github.io/telegram-digest-site/

## Запуск у себя

```bash
npm install
npm run dev
```

Сайт откроется на `http://localhost:4321/telegram-digest-site/`.

Проверенная сборка:

```bash
npm run build
npm run preview
```

## Что поменять перед публикацией

Все главные данные собраны в `src/config.ts`:

- название сервиса (сейчас временное — «Дайджест»);
- ссылка на бота (сейчас `@summary_123_test_demo_bot`);
- цена, период, лимиты каналов;
- номер счётчика Яндекс Метрики.

### Домен и адрес

По умолчанию сайт собирается для GitHub Pages:

- `SITE_URL=https://vibecodingdemo-oss.github.io`
- `BASE_PATH=/telegram-digest-site`

Для своего домена:

```bash
SITE_URL=https://ваш-домен.рф BASE_PATH=/ npm run build
```

Эти же значения передаются в workflow `.github/workflows/deploy.yml`.

### Метрика

Создайте счётчик в Яндекс Метрике и положите его номер в `.env`:

```bash
PUBLIC_YM_ID=12345678
```

При сборке на GitHub Pages добавьте `PUBLIC_YM_ID` в переменные репозитория (Settings → Secrets and variables → Actions → Variables).

Цели, которые отправляет сайт:

- `cta_hero_click` — клик по главной кнопке первого экрана;
- `cta_final_click` — клик по финальной кнопке;
- `pricing_view` — блок тарифов показан на экране;
- `faq_open` — открыт вопрос FAQ;
- `telegram_redirect` — любой переход в Telegram-бота (с меткой места: `hero`, `pricing`, `final`, `header`, `footer`).

## Что уже есть

- SEO: title, description, один H1, canonical, Open Graph, Twitter Card, JSON-LD (Organization, WebSite, FAQPage), `robots.txt`, `sitemap-index.xml`, `llms.txt`.
- Реальные скриншоты тестового экрана бота в WebP с размерами и alt.
- Мобильная версия. Lighthouse на телефоне: производительность 100, доступность 100, SEO 100.
- Пример дайджеста — явно обозначенный макет по реальным публикациям @glavhack и @moscowmap от 22.12.2026.
- Страницы `/privacy/` и `/terms/` — заглушки с пометкой «документ готовится», закрыты от индексации.

## Автопубликация

Workflow `.github/workflows/deploy.yml` собирает сайт и выкладывает его на GitHub Pages при каждом push в `main`. В настройках репозитория источник Pages должен быть **GitHub Actions**.

## Что нужно добавить руками

- Название сервиса и домен.
- Полные тексты политики конфиденциальности и условий подписки (оферты), реквизиты владельца.
- Контакт поддержки (сейчас в подвале указан только бот).
- Номер счётчика Яндекс Метрики и цели в её кабинете.
- Код подтверждения Яндекс Вебмастера и Google Search Console.
- После подготовки юридических документов: убрать `noindex` на `/privacy/` и `/terms/` и фильтр в `astro.config.mjs`.
