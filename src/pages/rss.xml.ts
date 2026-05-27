import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { isPostPublic } from '../lib/postVisibility';
import { readData } from '../lib/readData';

export async function GET(context: APIContext) {
  const posts = await getCollection('blog', ({ data }) => isPostPublic(data));
  const site = readData('siteConfig.json', {});

  return rss({
    title: site.name || 'Somando Destinos',
    description: site.description || 'Roteiros de viagem, guias de destinos e dicas de turismo.',
    site: context.site!,
    items: posts
      .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
      .map((post) => ({
        title: post.data.title,
        pubDate: post.data.pubDate,
        description: post.data.description,
        link: `/${post.id}/`,
      })),
    customData: '<language>pt-br</language>',
  });
}
