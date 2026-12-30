import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';

const origin = 'https://amjadhossainrahat.github.io';
const root = new URL('../dist/', import.meta.url);
const files = new Set(
  (await readdir(root, { recursive: true })).map((item) =>
    item.replaceAll('\\', '/'),
  ),
);
const markup = new Map();
for (const file of files) {
  if (file.endsWith('.html'))
    markup.set(file, await readFile(new URL(file, root), 'utf8'));
}

const ids = new Map();
const titles = new Set();
const descriptions = new Set();
const canonicals = new Set();
for (const [file, html] of markup) {
  assert.equal([...html.matchAll(/<h1[\s>]/g)].length, 1, file);
  assert.match(html, /<title>[^<]+<\/title>/);
  assert.match(html, /<meta name="description" content="[^"]+"/);
  assert.match(
    html,
    file === '404.html' ? /content="noindex"/ : /rel="canonical"/,
  );
  if (file !== '404.html') {
    const title = html.match(/<title>([^<]+)<\/title>/)[1];
    const description = html.match(
      /<meta name="description" content="([^"]+)"/,
    )[1];
    const canonical = new URL(file.replace(/index\.html$/, ''), origin + '/')
      .href;
    assert(!titles.has(title), `Duplicate title in ${file}`);
    assert(!descriptions.has(description), `Duplicate description in ${file}`);
    assert(
      html.includes(`rel="canonical" href="${canonical}"`),
      `Canonical for ${file}`,
    );
    assert(
      html.includes(`property="og:url" content="${canonical}"`),
      `Open Graph URL for ${file}`,
    );
    assert.doesNotMatch(html, /<meta name="robots"[^>]*noindex/);
    if (/^work\/.+\/index\.html$/.test(file)) {
      const data = JSON.parse(
        html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1],
      );
      assert(
        data['@graph'].some(
          (entry) =>
            entry['@type'] === 'Article' &&
            entry.mainEntityOfPage === canonical,
        ),
      );
      assert(
        data['@graph'].some(
          (entry) =>
            entry['@type'] === 'BreadcrumbList' &&
            entry.itemListElement.at(-1).item === canonical,
        ),
      );
    }
    titles.add(title);
    descriptions.add(description);
    canonicals.add(canonical);
  }
  const values = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(new Set(values).size, values.length, `Duplicate id in ${file}`);
  ids.set(file, new Set(values));
  assert.doesNotMatch(
    html,
    /<(?:script|link)\b[^>]*(?:src|href)="https?:\/\/(?!amjadhossainrahat\.github\.io)/,
  );
}

let references = 0;
for (const [file, html] of markup) {
  const base = new URL(file.replace(/index\.html$/, ''), origin + '/');
  for (const [, href] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const url = new URL(href, base);
    if (url.origin !== origin) continue;
    const relative = decodeURI(url.pathname.slice(1));
    const target = url.pathname.endsWith('/')
      ? relative + 'index.html'
      : relative;
    assert(files.has(target), `${file} → ${href}`);
    if (url.hash && ids.has(target))
      assert(
        ids.get(target).has(decodeURIComponent(url.hash.slice(1))),
        `${file} → ${href}`,
      );
    references += 1;
  }
}

for (const hash of [
  'home',
  'journey',
  'recognition',
  'community',
  'expertise',
  'challenges',
  'global-experience',
  'leadership',
  'approach',
  'writing',
  'contact',
]) {
  assert(ids.get('index.html').has(hash), `Legacy anchor #${hash}`);
}
assert.equal(
  [...markup.keys()].filter((file) => /^work\/.+\/index\.html$/.test(file))
    .length,
  10,
);
assert(
  markup.has('work/health-sector-product-engineering/index.html'),
  'Health-sector case study',
);
for (const file of [
  'robots.txt',
  'sitemap.xml',
  'sitemap-index.xml',
  'sitemap-0.xml',
  '.nojekyll',
  'portfolio-preview.jpg',
])
  assert(files.has(file), file);
for (const file of files) assert(!/^(?:docs\/|src\/|\.env)/.test(file), file);
const sitemap = await readFile(new URL('sitemap-0.xml', root), 'utf8');
const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (match) => match[1],
);
assert.equal(
  locations.length,
  canonicals.size,
  'One sitemap URL per indexable page',
);
assert.deepEqual(
  new Set(locations),
  canonicals,
  'Sitemap URLs must match the canonical pages',
);

async function bytes(pattern) {
  let total = 0;
  for (const file of files)
    if (pattern.test(file))
      total += gzipSync(await readFile(new URL(file, root))).length;
  return total;
}
const js = await bytes(/^_astro\/.*\.js$/);
const css = await bytes(/^_astro\/.*\.css$/);
const imageSize = Math.max(
  ...(await Promise.all(
    [...files]
      .filter((file) => /^_astro\/(?:knife|landscape)\./.test(file))
      .map(async (file) => (await readFile(new URL(file, root))).length),
  )),
);
assert(
  js <= 150 * 1024 && css <= 60 * 1024,
  'Compressed bundle budget exceeded',
);
assert(imageSize <= 250 * 1024, 'Hero image variant budget exceeded');
console.log(
  `${markup.size} HTML pages, ${references} local references. Gzipped site-wide JS ${js} B, CSS ${css} B. Largest hero image variant ${imageSize} B.`,
);
