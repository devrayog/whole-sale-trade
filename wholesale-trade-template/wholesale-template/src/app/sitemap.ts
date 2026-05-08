import { MetadataRoute } from 'next'
const BASE = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com'
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE, priority: 1.0, changeFrequency: 'weekly' },
    { url: `${BASE}/products`, priority: 0.9, changeFrequency: 'weekly' },
    { url: `${BASE}/about`, priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE}/enquiry`, priority: 0.95, changeFrequency: 'monthly' },
    { url: `${BASE}/contact`, priority: 0.8, changeFrequency: 'monthly' },
  ].map(p => ({ ...p, lastModified: new Date() }))
}
