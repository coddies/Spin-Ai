// Post-build SEO prerender for SpinWheel AI.
//
// The site is a React SPA: every route would otherwise serve the same
// index.html with the homepage title, description and canonical URL.
// That makes blog posts look like duplicates of the homepage to Google.
//
// This script runs after `vite build`. For every route it writes a copy
// of dist/index.html into dist/<route>/index.html with that route's own
// title, meta description, canonical, Open Graph / Twitter tags and
// (for blog posts) BlogPosting + BreadcrumbList structured data.
// Apache serves the real directory file first (.htaccess only rewrites
// when the file/directory does not exist), and React then boots as usual.
//
// Blog routes are read from src/pages/BlogPage.jsx, so a new post added
// there is prerendered automatically on the next deploy.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const SITE = 'https://spinwheelai.online';

const templatePath = join(dist, 'index.html');
if (!existsSync(templatePath)) {
  console.error('prerender-meta: dist/index.html not found, skipping');
  process.exit(0);
}
const template = readFileSync(templatePath, 'utf8');

const staticRoutes = [
  {
    path: '/blog',
    title: 'SpinWheel AI Blog | Classroom, Giveaway, Dinner, Team & Party Guides',
    description:
      'Practical spin wheel guides people actually search for: classroom name picker, giveaway winner picker, dinner wheel, yes or no wheel, random team generator, truth or dare and number picker. Free, no signup.',
  },
  {
    path: '/about',
    title: 'About SpinWheel AI - Free AI Wheel Spinner by Muhammad Burhan',
    description:
      'About SpinWheel AI: a free AI-powered spin wheel and random picker built by Muhammad Burhan, a Full-Stack AI Developer. No signup, no personal data collected.',
  },
  {
    path: '/faq',
    title: 'FAQ - SpinWheel AI | Frequently Asked Questions',
    description:
      'Frequently asked questions about SpinWheel AI. Learn how our free AI wheel spinner works, about privacy, usage limits, features, and more.',
  },
  {
    path: '/contact',
    title: 'Contact Us - SpinWheel AI | Get in Touch',
    description:
      'Contact SpinWheel AI team. Have questions about our free AI wheel spinner? We respond within 24-48 hours. Reach us at spinwheelai@spinwheelai.online',
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy - SpinWheel AI | How We Protect Your Data',
    description:
      "Privacy Policy for SpinWheel AI. We don't collect personal data. Learn how we use local storage, AdSense, and protect your privacy.",
  },
  {
    path: '/terms-of-service',
    title: 'Terms of Service - SpinWheel AI | Usage Terms & Conditions',
    description:
      'Read the Terms of Service for SpinWheel AI. Understand how to use our free AI wheel spinner tool, usage limits, AI content disclaimers, and governing policies.',
  },
];

function blogRoutes() {
  const blogPagePath = join(root, 'src', 'pages', 'BlogPage.jsx');
  if (!existsSync(blogPagePath)) return [];
  const source = readFileSync(blogPagePath, 'utf8');
  const routes = [];
  const pattern =
    /slug:\s*'([^']+)',\s*\n\s*title:\s*'([^']+)',\s*\n\s*excerpt:\s*'([^']+)'/g;
  let match;
  while ((match = pattern.exec(source)) !== null) {
    routes.push({
      path: `/blog/${match[1]}`,
      title: `${match[2]} - SpinWheel AI Blog`,
      headline: match[2],
      description: match[3],
      article: true,
    });
  }
  return routes;
}

const escapeHtml = (text) =>
  text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

function replaceTag(html, pattern, replacement) {
  return pattern.test(html) ? html.replace(pattern, replacement) : html;
}

function buildPage(route) {
  const url = `${SITE}${route.path}`;
  const title = escapeHtml(route.title);
  const description = escapeHtml(route.description);
  let html = template;

  html = replaceTag(html, /<title>[\s\S]*?<\/title>/, `<title>${title}</title>`);
  html = replaceTag(
    html,
    /<meta name="description" content="[^"]*" \/>/,
    `<meta name="description" content="${description}" />`,
  );
  html = replaceTag(
    html,
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${url}" />`,
  );
  html = replaceTag(
    html,
    /<meta property="og:title" content="[^"]*" \/>/,
    `<meta property="og:title" content="${title}" />`,
  );
  html = replaceTag(
    html,
    /<meta property="og:description" content="[^"]*" \/>/,
    `<meta property="og:description" content="${description}" />`,
  );
  html = replaceTag(
    html,
    /<meta property="og:url" content="[^"]*" \/>/,
    `<meta property="og:url" content="${url}" />`,
  );
  html = replaceTag(
    html,
    /<meta property="og:type" content="[^"]*" \/>/,
    `<meta property="og:type" content="${route.article ? 'article' : 'website'}" />`,
  );
  html = replaceTag(
    html,
    /<meta name="twitter:title" content="[^"]*" \/>/,
    `<meta name="twitter:title" content="${title}" />`,
  );
  html = replaceTag(
    html,
    /<meta name="twitter:description" content="[^"]*" \/>/,
    `<meta name="twitter:description" content="${description}" />`,
  );

  // The homepage WebApplication/FAQ schema must not be copied onto
  // every other page. Blog posts get their own structured data instead.
  html = html.replace(
    /\s*<!-- JSON-LD Structured Data: WebApplication -->[\s\S]*?(?=\s*<!-- Google AdSense -->)/,
    '',
  );

  if (route.article) {
    const schema = [
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: route.headline,
        description: route.description,
        image: `${SITE}/og-image.png`,
        author: { '@type': 'Person', name: 'Muhammad Burhan' },
        publisher: {
          '@type': 'Organization',
          name: 'SpinWheel AI',
          logo: { '@type': 'ImageObject', url: `${SITE}/og-image.png` },
        },
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog` },
          { '@type': 'ListItem', position: 3, name: route.headline, item: url },
        ],
      },
    ];
    const schemaTags = schema
      .map(
        (entry) =>
          `    <script type="application/ld+json">\n    ${JSON.stringify(entry)}\n    </script>`,
      )
      .join('\n');
    html = html.replace('</head>', `${schemaTags}\n  </head>`);
  }

  // Real heading + summary for crawlers and visitors without JavaScript.
  const noscript =
    `<noscript><main><h1>${escapeHtml(route.headline || route.title)}</h1>` +
    `<p>${description}</p>` +
    `<p><a href="${url}">${title}</a> · <a href="${SITE}/">SpinWheel AI free spin wheel</a></p>` +
    `</main></noscript>`;
  html = html.replace('</body>', `    ${noscript}\n  </body>`);

  return html;
}

const routes = [...staticRoutes, ...blogRoutes()];
for (const route of routes) {
  const outDir = join(dist, route.path);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'index.html'), buildPage(route));
}
console.log(`prerender-meta: wrote ${routes.length} route pages`);
