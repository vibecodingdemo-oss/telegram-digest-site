# Telegram Digest Site

Одностраничный лендинг Telegram-сервиса персональных ежедневных дайджестов. Сделан на [Astro](https://astro.build/): без лишнего JavaScript, только разметка, стили, две картинки и небольшой скрипт аналитики.

Сайт опубликован на GitHub Pages с собственным доменом: https://vyzhimkabot.site/

## Запуск у себя

```bash
npm install
npm run dev
```

Сайт откроется на `http://localhost:4321/`.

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

Основной домен — `vyzhimkabot.site`, он записан в `public/CNAME`. По умолчанию сайт собирается под корень сайта:

- `SITE_URL=https://vyzhimkabot.site`
- `BASE_PATH=/`

Эти же значения передаются в workflow `.github/workflows/deploy.yml`.

Домен привязан к GitHub Pages. DNS у регистратора:

- `A` для `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- `A` (или `CNAME`) для `www`: `vibecodingdemo-oss.github.io`

Сборка для превью в подпапке GitHub Pages:

```bash
SITE_URL=https://vibecodingdemo-oss.github.io BASE_PATH=/telegram-digest-site npm run build
```

### Метрика

Счётчик Яндекс Метрики `115425741` подключён в общем шаблоне `src/layouts/BaseLayout.astro` по умолчанию. При необходимости номер можно переопределить в `.env`:

```bash
PUBLIC_YM_ID=12345678
```

Если `PUBLIC_YM_ID` не задан или пуст, используется счётчик `115425741`.

Цели, которые отправляет сайт:

- `click_bot` — клик по любой ссылке или кнопке, ведущей в Telegram-бота (в параметрах передаётся `placement`);
- `cta_hero_click` — клик по главной кнопке первого экрана;
- `cta_final_click` — клик по финальной кнопке;
- `pricing_view` — блок тарифов показан на экране;
- `faq_open` — открыт вопрос FAQ;
- `telegram_redirect` — любой переход в Telegram-бота (с меткой места: `hero`, `pricing`, `final`, `header`, `footer`).

## Блог

Блог — это папка `src/content/blog/`. Каждая статья — отдельный Markdown-файл, имя файла латиницей через дефис: `kak-chitat-telegram-kanaly.md` → адрес `/blog/kak-chitat-telegram-kanaly/`.

- Шаблон статьи: `src/content/blog/_TEMPLATE.md`. Скопируйте его под новым именем, заполните поля и уберите `draft: true`. Пока стоит `draft: true`, сайт статью не публикует.
- Что обязательно в шапке файла (frontmatter): `title` (до 60 символов), `h1`, `description` (до 160), `answer` (первый абзац — прямой ответ), `publishedAt`, `faq` (1–7 вопросов), `sources` (минимум один источник). Необязательно: `updatedAt`, `related`, `draft`.
- `draft: true` — статья не публикуется, не попадает в список, sitemap и `llms.txt`. Перед публикацией поставьте `draft: false`.
- Шаблон страницы статьи (`src/pages/blog/[slug].astro`) сам выводит: первый абзац-ответ, текст, кнопку в бота с UTM `utm_source=blog&utm_campaign=blog/<адрес-статьи>`, вопросы и ответы с разметкой FAQPage, источники, блок «Читать дальше» и разметку Article + BreadcrumbList.
- Список статей — `src/pages/blog/index.astro`. Пока статей нет, он показывает заглушку «Статей пока нет».
- Сборка сама проверяет поля: если `title` длиннее 60 символов или забыт `sources`, `npm run build` остановится и напишет, что исправить.
- Новые статьи автоматически попадают в `sitemap-0.xml` и `llms.txt`.

## Что уже есть

- SEO: title, description, один H1, canonical, Open Graph, Twitter Card, JSON-LD (Organization, WebSite, FAQPage), `robots.txt`, `sitemap-index.xml`, `llms.txt`.
- Реальные скриншоты тестового экрана бота в WebP с размерами и alt.
- Мобильная версия. Lighthouse на телефоне: производительность 100, доступность 100, SEO 100.
- Пример дайджеста — явно обозначенный макет по реальным публикациям @glavhack и @moscowmap от 22.12.2026.
- Страницы `/privacy/` и `/terms/` — заглушки с пометкой «документ готовится», закрыты от индексации.

## Автопубликация

Workflow `.github/workflows/deploy.yml` собирает сайт и выкладывает его на GitHub Pages при каждом push в `main`. В настройках репозитория источник Pages должен быть **GitHub Actions**, а в поле Custom domain указан `vyzhimkabot.site`.

## Что нужно добавить руками

- Название сервиса и домен.
- Полные тексты политики конфиденциальности и условий подписки (оферты), реквизиты владельца.
- Контакт поддержки (сейчас в подвале указан только бот).
- Номер счётчика Яндекс Метрики и цели в её кабинете.
- Код подтверждения Яндекс Вебмастера и Google Search Console.
- После подготовки юридических документов: убрать `noindex` на `/privacy/` и `/terms/` и фильтр в `astro.config.mjs`.
