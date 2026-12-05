import { test, expect } from '@playwright/test';
test('Unfold the delivered invitation with Enter', async ({ page }) => {
  await page.goto('/');
  await expect(
    page.getByRole('heading', { name: 'Folded Invitation', exact: true }),
  ).toBeVisible();
  await page.getByLabel('Where', { exact: true }).fill('Glasshouse');
  await page.goto((await page.getByText('Open shareable invitation').getAttribute('href'))!);
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Write your invitation' })).toHaveCount(0);
  for (let i = 0; i < 3; i++) await page.getByText('Unfold next panel').press('Enter');
  await expect(page.getByText('Glasshouse')).toBeVisible();
  await expect(page.locator('.fold').last()).toHaveCSS('animation-name', 'none');
  if (process.env.CAPTURE_PREVIEW && test.info().project.name === 'desktop')
    await page.screenshot({ path: 'docs/preview.png', fullPage: true });
  const width = page.viewportSize()!.width;
  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
    .toBeLessThanOrEqual(width);
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(page.locator(':focus')).toHaveCount(1);
});

test('Settle an animated fold flat on the paper', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await page.getByText('Unfold next panel').press('Enter');
  await expect(page.locator('.fold.open')).toHaveCSS('transform', 'none');
  await expect(page.getByText('Saturday at four', { exact: true })).toBeVisible();
});
