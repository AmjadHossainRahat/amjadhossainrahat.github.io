import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('mobile homepage stays stable while fonts and theme controls load', async ({
  page,
  browserName,
}) => {
  test.skip(
    browserName !== 'chromium',
    'Chromium exposes the Layout Instability API.',
  );
  await page.setViewportSize({ width: 393, height: 851 });
  await page.route(/\.(?:woff2|js)$/, async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 750));
    await route.continue();
  });
  await page.goto('/');
  await expect(
    page.getByRole('combobox', { name: 'Color theme' }),
  ).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  const cls = await page.evaluate(
    () =>
      new Promise<number>((resolve) => {
        let maximum = 0;
        let session = 0;
        let first = 0;
        let previous = 0;
        const observer = new PerformanceObserver((entries) => {
          for (const entry of entries.getEntries()) {
            const shift = entry as PerformanceEntry & {
              hadRecentInput: boolean;
              value: number;
            };
            if (shift.hadRecentInput) continue;
            const time = shift.startTime;
            if (!session || time - previous > 1000 || time - first > 5000) {
              first = time;
              session = 0;
            }
            previous = time;
            session += shift.value;
            maximum = Math.max(maximum, session);
          }
        });
        observer.observe({ type: 'layout-shift', buffered: true });
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            observer.disconnect();
            resolve(maximum);
          }),
        );
      }),
  );
  expect(cls).toBeLessThanOrEqual(0.1);
});

test('migration labels fit their boxes and the community CTA uses olive', async ({
  page,
}) => {
  for (const [route, width] of [
    ['/', 1440],
    ['/', 320],
    ['/work/trading-platform/', 390],
  ] as const) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    const inBounds = await page.locator('.migration svg').evaluate((svg) => {
      const boxes = [...svg.querySelectorAll('rect')].map((box) =>
        box.getBBox(),
      );
      const labels = [...svg.querySelectorAll('text')].slice(2, 4);
      return labels.map((label, index) => {
        const text = label.getBBox();
        const box = boxes[index];
        const padding = 4;
        return (
          text.x >= box.x + padding &&
          text.y >= box.y + padding &&
          text.x + text.width <= box.x + box.width - padding &&
          text.y + text.height <= box.y + box.height - padding
        );
      });
    });
    expect(inBounds, `${route} at ${width}px`).toEqual([true, true]);
  }
  await page.goto('/about/#community');
  const cta = page.getByRole('link', { name: /Visit CSE-Pothik/ });
  await expect(cta).toHaveAttribute('href', 'https://www.cse-pothik.com/');
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme });
    await expect(cta).toHaveCSS('background-color', 'rgb(53, 69, 44)');
  }
});

test('desktop navigation, history, theme, and legacy anchor', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/#writing');
  await expect(page.locator('#writing h2')).toBeInViewport();
  await page
    .getByRole('combobox', { name: 'Color theme' })
    .selectOption('dark');
  await page
    .getByRole('navigation', { name: 'Main navigation' })
    .getByRole('link', { name: 'Work', exact: true })
    .click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page
    .getByRole('link', { name: /Global Trading Platform Modernization/ })
    .click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'Global Trading',
  );
  await page.goBack();
  await expect(page).toHaveURL(/\/work\/$/);
  await page.goBack();
  await expect(page).toHaveURL(/#writing$/);
  await expect(page.locator('#writing h2')).toBeInViewport();
  await page.reload();
  await expect(page.locator('#writing h2')).toBeInViewport();
  expect(errors).toEqual([]);
});

test('reload restores an off-screen URL fragment after history navigation', async ({
  page,
}) => {
  await page.goto('/#writing');
  const heading = page.locator('#writing h2');
  await expect(heading).toBeInViewport();
  await page
    .getByRole('navigation', { name: 'Main navigation' })
    .getByRole('link', { name: 'Work', exact: true })
    .click();
  await page.goBack();
  await expect(page).toHaveURL(/#writing$/);
  await expect(heading).toBeInViewport();
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(heading).not.toBeInViewport();
  await page.reload();
  await expect(page).toHaveURL(/#writing$/);
  await expect(heading).toBeInViewport();
});

test('mobile menu and reduced-motion decision lab', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const menu = page.getByText('Menu', { exact: true });
  await menu.focus();
  await page.keyboard.press('Enter');
  await expect(
    page.getByRole('navigation', { name: 'Mobile navigation' }),
  ).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await expect(
    page.getByRole('navigation', { name: 'Mobile navigation' }),
  ).toBeHidden();
  await page.goto('/thinking/decision-lab/');
  await page.getByLabel('Domain boundary').selectOption('clear');
  await page
    .getByLabel('Deployment or scale pressure')
    .selectOption('independent');
  await page.getByLabel('Operational readiness').selectOption('ready');
  await page.getByRole('button', { name: 'Evaluate scenario' }).click();
  await expect(page.locator('#recommendation')).toContainText(
    'Evaluate extracting one service',
  );
});

test('core routes and navigation without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  try {
    await page.goto('/#expertise');
    await expect(page.locator('.capabilities a')).toHaveCount(7);
    await page.getByRole('link', { name: 'Problem solving' }).click();
    await expect(
      page.getByRole('heading', { name: 'Work', exact: true }),
    ).toBeVisible();
    await page.getByText('Menu', { exact: true }).click();
    await page
      .getByRole('navigation', { name: 'Mobile navigation' })
      .getByRole('link', { name: 'Thinking' })
      .click();
    await page.getByRole('link', { name: 'Try the decision lab' }).click();
    await expect(page.locator('#recommendation')).toContainText(
      'Start with a modular application',
    );
    await expect(
      page.getByRole('heading', { name: 'How the rules work' }),
    ).toBeVisible();
  } finally {
    await context.close();
  }
});

for (const colorScheme of ['light', 'dark'] as const) {
  test(`accessibility and responsive reflow in ${colorScheme}`, async ({
    page,
    browserName,
  }, testInfo) => {
    test.setTimeout(75_000);
    test.skip(
      browserName !== 'chromium',
      'Run the representative axe pass once.',
    );
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
    for (const width of [320, 390, 768, 1280, 1440, 2080]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/');
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
      if ([390, 768, 1440].includes(width)) {
        await page.screenshot({
          path: testInfo.outputPath(`home-${width}.png`),
          fullPage: true,
        });
      }
    }
    for (const route of [
      '/',
      '/work/',
      '/work/trading-platform/',
      '/thinking/decision-lab/',
      '/journey/',
      '/writing/',
      '/about/',
      '/contact/',
      '/404.html',
    ]) {
      await page.goto(route);
      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(violations, route).toEqual([]);
    }
  });
}
