import { test, expect } from '@playwright/test';

test('home page renders the property identity and primary booking action', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /welcome to shady meadows/i })).toBeVisible();
  await expect(page.getByRole('link', { name: /book now/i }).first()).toBeVisible();
});

test('room section exposes room cards', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /our rooms/i })).toBeVisible();
  await expect(page.getByText(/single/i).first()).toBeVisible();
});

test('admin route displays the login form without assuming credentials', async ({ page }) => {
  await page.goto('/#/admin');
  await expect(page.getByText(/login/i).first()).toBeVisible();
  await expect(page.getByLabel(/username/i)).toBeVisible();
  await expect(page.getByLabel(/password/i)).toBeVisible();
});
