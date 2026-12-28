import { expect, test } from '@playwright/test';

test('homepage renders the complete portfolio shell and hero', async ({ page }) => {
  const response = await page.goto('/');
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle(/Nidhi Bharvad/);
  await expect(page.getByRole('heading', { name: /Nidhi Bharvad/ })).toBeVisible();
  await expect(page.getByText('I build vision and LLM-powered tools.')).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
  await expect(page.locator('article.project-card')).toHaveCount(4);
});

test('projects page lists four projects with working case-study routes', async ({ page }) => {
  const response = await page.goto('/projects/');
  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', { name: 'Projects.' })).toBeVisible();
  await expect(page.locator('article.project-card')).toHaveCount(4);

  for (const slug of ['rowiee', 'safepulse', 'flood-segmentation', 'weight-space-programming']) {
    const detailResponse = await page.goto('/projects/' + slug + '/');
    expect(detailResponse?.status(), 'Expected ' + slug + ' case study to load').toBe(200);
    await expect(page.locator('main')).toBeVisible();
    await expect(page.getByRole('link', { name: 'All projects' })).toBeVisible();
  }
});

test('contact page exposes working contact destinations', async ({ page }) => {
  const response = await page.goto('/contact/');
  expect(response?.status()).toBe(200);
  await expect(page.locator('a[href="mailto:bharvadnidhi11@gmail.com"]')).toBeVisible();
  await expect(page.locator('a[href="https://github.com/bharvadnidhi9"]')).toBeVisible();
});

test('mobile navigation opens and closes', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const menuButton = page.getByRole('button', { name: 'Open navigation menu' });
  await expect(menuButton).toBeVisible();
  await menuButton.click();
  await expect(page.getByRole('link', { name: 'Projects', exact: true }).last()).toBeVisible();
  await page.getByRole('button', { name: 'Close navigation menu' }).click();
  await expect(page.locator('#mobileMenu')).toBeHidden();
});
