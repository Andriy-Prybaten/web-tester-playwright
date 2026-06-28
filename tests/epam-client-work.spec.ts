import { expect, test } from '@playwright/test';

test('EPAM Services navigation opens Client Work page', async ({ page }) => {
  await page.goto('https://www.epam.com/');

  await page.locator('a[href="/services"]').nth(2).click();
  await expect(page).toHaveURL(/\/services$/);

  await page.getByRole('link', { name: 'Explore Our Client Work' }).click();

  await expect(page.getByText('Client Work', { exact: false })).toBeVisible();
});
