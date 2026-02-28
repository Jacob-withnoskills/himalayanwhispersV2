const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://www.drukquest.com';

// Only include routes that actually exist in the app
const routes = [
  { url: '/',         changefreq: 'weekly',  priority: 1.0 },
  { url: '/about',    changefreq: 'monthly', priority: 0.7 },
  { url: '/packages', changefreq: 'weekly',  priority: 0.9 },
  { url: '/faq',      changefreq: 'monthly', priority: 0.6 },
  { url: '/contact',  changefreq: 'monthly', priority: 0.7 },
];

function buildSitemap(routes) {
  const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
  const xmlHeader =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
  const xmlFooter = `</urlset>`;

  const urlEntries = routes
    .map(
      (route) => `
  <url>
    <loc>${BASE_URL}${route.url}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
    )
    .join('');

  return xmlHeader + urlEntries + '\n' + xmlFooter;
}

const sitemap = buildSitemap(routes);
fs.writeFileSync(path.resolve(__dirname, 'public', 'sitemap.xml'), sitemap);
console.log('✅ Sitemap generated successfully at public/sitemap.xml');