import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const emptyToUndefined = (v: unknown) => (v === null || v === '' ? undefined : v);
const emptyToList = (v: unknown) => (v === null || v === undefined || v === '' ? [] : v);
// "2026-05-12T14:30"처럼 시간대 없이 저장된 날짜는 적힌 그대로의 날짜로 읽는다
// (빌드하는 컴퓨터의 시간대에 따라 하루씩 밀리지 않게)
const asWallTime = (v: unknown) =>
  typeof v === 'string' && /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(:\d{2})?$/.test(v.trim())
    ? v.trim().replace(' ', 'T') + 'Z'
    : v;

const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.preprocess(emptyToUndefined, z.string().optional()),
      date: z.preprocess(asWallTime, z.coerce.date()),
      tags: z.preprocess(emptyToList, z.array(z.string())),
      photos: z.preprocess(emptyToList, z.array(image())),
      // 영상 주소 (선택). "/media/파일.mp4" 또는 "https://…"
      video: z.preprocess(emptyToUndefined, z.string().optional()),
    }),
});

export const collections = { posts };
