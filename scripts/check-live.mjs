import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const site = new URL(
  process.env.PORTFOLIO_URL ?? 'https://amjadhossainrahat.github.io/',
);
const canonical = new URL('https://amjadhossainrahat.github.io/');

async function fetchPage(path, type) {
  const url = new URL(path, site);
  const response = await fetch(url, {
    redirect: 'error',
    signal: AbortSignal.timeout(15_000),
    headers: { 'Cache-Control': 'no-cache' },
  });
  assert.equal(response.status, 200, url.href);
  assert.match(response.headers.get('content-type') ?? '', type, url.href);
  return response;
}

const home = await (await fetchPage('/', /text\/html/)).text();
if (process.env.PORTFOLIO_RELEASE) {
  assert(
    home.includes(
      `name="portfolio-release" content="${process.env.PORTFOLIO_RELEASE}"`,
    ),
    'Expected release SHA',
  );
}
assert.match(home, /<title>Amjad Hossain \| Tech Problem Solver<\/title>/);
assert.match(home, /Swiss Army Knife/);
assert.match(home, /id="writing"/);
assert.match(home, /id="expertise"/);
assert(
  home.includes(`rel="canonical" href="${canonical.href}"`),
  'Homepage canonical',
);

for (const [route, text] of [
  ['/work/trading-platform/', 'Global Trading Platform Modernization'],
  ['/thinking/decision-lab/', 'Architecture decision lab'],
  ['/writing/', 'Writing &amp; perspectives'],
]) {
  const page = await (await fetchPage(route, /text\/html/)).text();
  assert(page.includes(text), route);
}

await fetchPage('/robots.txt', /text\/plain/);
await fetchPage('/sitemap-index.xml', /xml/);
const preview = new URL('/portfolio-preview.jpg', canonical);
for (const attribute of ['property="og:image"', 'name="twitter:image"']) {
  assert(home.includes(`${attribute} content="${preview.href}"`), attribute);
}
assert.match(home, /property="og:image:width" content="1200"/);
assert.match(home, /property="og:image:height" content="630"/);
const image = await fetchPage(preview.pathname, /image\/jpeg/);
const expectedImage = await readFile(
  new URL('../public/portfolio-preview.jpg', import.meta.url),
);
assert(
  Buffer.from(await image.arrayBuffer()).equals(expectedImage),
  'Social preview image bytes',
);

console.log(
  `Verified ${site.href}, deep links, crawler files, and the 1200 × 630 social image.`,
);
