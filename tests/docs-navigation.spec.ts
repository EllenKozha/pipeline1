import { test, expect } from '@playwright/test';

test('docs page has search', async ({ page }) => {
  await page.goto('https://playwright.dev/docs/intro');

  // The docs header exposes a search button.
  await expect(page.getByRole('button', { name: /search/i })).toBeVisible();
});
