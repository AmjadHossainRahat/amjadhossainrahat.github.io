import { mkdir, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright-core';
import lighthouse from 'lighthouse';
import desktopConfig from 'lighthouse/core/config/desktop-config.js';

const port = 9227;
const browser = await chromium.launch({
  executablePath: process.env.PORTFOLIO_CHROMIUM_PATH,
  args: [`--remote-debugging-port=${port}`],
});
const origin = process.env.PORTFOLIO_PREVIEW_ORIGIN ?? 'http://127.0.0.1:4321';
const checks = [
  ['performance', 0.95],
  ['accessibility', 1],
  ['best-practices', 1],
  ['seo', 1],
];
const rows = [];
const median = (values) =>
  [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];
try {
  await mkdir('.lhci', { recursive: true });
  const routes = [
    ['home', '/'],
    ['work', '/work/'],
    ['case', '/work/trading-platform/'],
    ['lab', '/thinking/decision-lab/'],
    ['writing', '/writing/'],
  ];
  const selected = process.argv.slice(2);
  if (
    selected.some((name) => !routes.some(([routeName]) => routeName === name))
  ) {
    throw new Error(`Unknown Lighthouse route: ${selected.join(', ')}`);
  }
  for (const [device, config] of [
    ['mobile', undefined],
    ['desktop', desktopConfig],
  ]) {
    for (const [name, route] of routes) {
      if (selected.length && !selected.includes(name)) continue;
      const runs = [];
      for (let sample = 1; sample <= 3; sample++) {
        const { lhr } = await lighthouse(
          origin + route,
          {
            port,
            output: 'json',
            logLevel: 'error',
            onlyCategories: checks.map(([category]) => category),
          },
          config,
        );
        if (lhr.runtimeError) throw new Error(lhr.runtimeError.message);
        await writeFile(
          `.lhci/${device}-${name}-${sample}.json`,
          JSON.stringify(lhr),
        );
        runs.push(lhr);
      }
      const scores = Object.fromEntries(
        checks.map(([key]) => [
          key,
          median(runs.map(({ categories }) => categories[key].score)),
        ]),
      );
      const lcp = median(
        runs.map(
          ({ audits }) => audits['largest-contentful-paint'].numericValue,
        ),
      );
      const cls = median(
        runs.map(
          ({ audits }) => audits['cumulative-layout-shift'].numericValue,
        ),
      );
      const tbt = median(
        runs.map(({ audits }) => audits['total-blocking-time'].numericValue),
      );
      rows.push({ device, route, ...scores, lcp, cls, tbt });
      if (
        checks.some(([key, target]) => scores[key] < target) ||
        lcp > 2500 ||
        cls > 0.1
      )
        process.exitCode = 1;
    }
  }
} finally {
  await browser.close();
  console.table(rows);
}
