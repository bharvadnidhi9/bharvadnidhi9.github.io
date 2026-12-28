import { expect, test } from '@playwright/test';

test('homepage loads and displays the portfolio owner', async ({ page }) => {
  const response = await page.goto('/');
  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', { name: 'Nidhi Bharvad' })).toBeVisible();
});

test('projects page displays the four main projects', async ({ page }) => {
  const response = await page.goto('/projects/');
  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', { name: 'Projects' })).toBeVisible();
  await expect(page.locator('article.card')).toHaveCount(4);
});

test('contact page exposes the email link', async ({ page }) => {
  const response = await page.goto('/contact/');
  expect(response?.status()).toBe(200);
  await expect(page.locator('a[href="mailto:bharvadnidhi11@gmail.com"]')).toBeVisible();
});
