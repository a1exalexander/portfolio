import { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/blog';
import { MENTOR_ENABLED, SERVICES_ENABLED } from '@/lib/features';

const BASE_URL = 'https://www.sashkoratushnyi.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();

  const blogUrls: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  return [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/online-shops`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    ...(MENTOR_ENABLED
      ? [
          {
            url: `${BASE_URL}/mentor`,
            lastModified: new Date(),
            changeFrequency: 'monthly' as const,
            priority: 0.9,
          },
        ]
      : []),
    ...(SERVICES_ENABLED
      ? [
          {
            url: `${BASE_URL}/services`,
            lastModified: new Date(),
            changeFrequency: 'monthly' as const,
            priority: 0.9,
          },
        ]
      : []),
    ...blogUrls,
  ];
}
