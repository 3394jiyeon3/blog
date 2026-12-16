import { getCollection, type CollectionEntry } from 'astro:content';
import { SITE } from '../site';

export type Post = CollectionEntry<'posts'>;

/** 모든 글, 최신순 */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts');
  return posts.sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf() || b.id.localeCompare(a.id),
  );
}

/** 글 목록을 페이지 단위로 나누기 (글이 없어도 1페이지는 만든다) */
export function toPages(posts: Post[]) {
  const total = Math.max(1, Math.ceil(posts.length / SITE.pageSize));
  return Array.from({ length: total }, (_, i) => ({
    // 1페이지는 기본 주소, 2페이지부터는 page/2 형태
    param: i === 0 ? undefined : `page/${i + 1}`,
    posts: posts.slice(i * SITE.pageSize, (i + 1) * SITE.pageSize),
    current: i + 1,
    total,
  }));
}
