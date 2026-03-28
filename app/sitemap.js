export default function sitemap() {
  const baseUrl = 'https://sophie-glamour.com'
  const lastModified = new Date()

  const routes = [
    { url: '/', priority: 1.0, changeFrequency: 'weekly' },
    { url: '/services', priority: 0.9, changeFrequency: 'weekly' },
    { url: '/forfaits', priority: 0.8, changeFrequency: 'weekly' },
    { url: '/gallery', priority: 0.8, changeFrequency: 'weekly' },
    { url: '/booking', priority: 0.9, changeFrequency: 'monthly' },
    { url: '/about', priority: 0.7, changeFrequency: 'monthly' },
    { url: '/contact', priority: 0.7, changeFrequency: 'monthly' },
  ]

  return routes.map(({ url, priority, changeFrequency }) => ({
    url: `${baseUrl}${url}`,
    lastModified,
    changeFrequency,
    priority,
  }))
}
