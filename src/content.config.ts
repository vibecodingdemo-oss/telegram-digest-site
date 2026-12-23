import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const faqItem = z.object({
  question: z.string().min(5, 'faq.question: вопрос слишком короткий'),
  answer: z.string().min(10, 'faq.answer: ответ слишком короткий'),
});

const sourceItem = z.object({
  title: z.string().min(3, 'sources.title: укажите название источника'),
  url: z.string().url('sources.url: нужна полная ссылка, например https://example.com/...'),
});

// Статьи блога: обычные Markdown-файлы в src/content/blog/.
// Шаблон _TEMPLATE.md тоже лежит здесь, но у него draft: true — на сайт он не попадает.
const blog = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/blog',
  }),
  schema: z.object({
    // title для поиска и вкладки браузера — до 60 символов, главный запрос ближе к началу.
    title: z.string().max(60, 'title: для SEO не длиннее 60 символов'),
    // H1 для человека: может отличаться от title и быть длиннее.
    h1: z.string().min(10, 'h1: укажите заголовок статьи для человека'),
    // description для поиска — до 160 символов, с пользой и призывом.
    description: z.string().max(160, 'description: для SEO не длиннее 160 символов'),
    // Первый абзац статьи — прямой ответ на вопрос из заголовка, 2–3 предложения.
    answer: z.string().min(40, 'answer: первый абзац — прямой ответ на вопрос из заголовка, 2–3 предложения'),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    draft: z.boolean().default(false),
    // Вопросы и ответы внизу статьи. Они же попадают в разметку FAQPage.
    faq: z
      .array(faqItem)
      .min(1, 'faq: добавьте хотя бы один вопрос и ответ')
      .max(7, 'faq: достаточно 3–5 вопросов, максимум 7'),
    // Источники фактов. Выводятся отдельным разделом со ссылками.
    sources: z.array(sourceItem).min(1, 'sources: укажите хотя бы один источник'),
    // Необязательно: id (имя файла без .md) других статей для блока «Читать дальше».
    related: z.array(z.string()).default([]),
  }),
});

export const collections = { blog };
