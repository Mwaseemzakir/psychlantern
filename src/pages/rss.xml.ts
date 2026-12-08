import rss from '@astrojs/rss';
import { SITE } from '../config';
import { getPosts, postUrl } from '../lib/posts';
import { absoluteUrl } from '../lib/url';

export async function GET() {
  const posts = await getPosts();
  return rss({
    title: SITE.name,
    description: SITE.description,
    // Item links from postUrl() already include the base path, so the channel link must too.
    site: absoluteUrl('/'),
    trailingSlash: true,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: postUrl(post),
      categories: [post.data.category, ...post.data.tags],
    })),
    customData: `<language>${SITE.lang}</language>`,
  });
}
