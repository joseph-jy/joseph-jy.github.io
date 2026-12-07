import { getCollection, type CollectionEntry } from 'astro:content';
import { SITE_TIMEZONE } from './consts';

export type Post = CollectionEntry<'posts'>;

/** Published posts, newest first. Drafts are visible only in dev. */
export async function getPosts(): Promise<Post[]> {
	const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function postUrl(post: Post): string {
	return `/posts/${post.id}/`;
}

export function tagUrl(tag: string): string {
	return `/tags/${encodeURIComponent(tag)}/`;
}

/** Tag name -> posts with that tag, sorted by count (desc) then name. */
export function groupByTag(posts: Post[]): [string, Post[]][] {
	const map = new Map<string, Post[]>();
	for (const post of posts) {
		for (const tag of post.data.tags) {
			map.set(tag, [...(map.get(tag) ?? []), post]);
		}
	}
	return [...map.entries()].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0], 'ko'));
}

/** Rough reading time for Korean/English mixed text. */
export function readingMinutes(body: string = ''): number {
	const text = body.replace(/```[\s\S]*?```/g, '').replace(/<[^>]+>/g, '');
	const hangul = (text.match(/[가-힣]/g) ?? []).length;
	const words = text.replace(/[가-힣]/g, ' ').split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.round(hangul / 500 + words / 220));
}

/** YYYY-MM-DD in the site timezone (build machines run in UTC). */
export function formatDate(date: Date): string {
	return new Intl.DateTimeFormat('en-CA', { timeZone: SITE_TIMEZONE }).format(date);
}
