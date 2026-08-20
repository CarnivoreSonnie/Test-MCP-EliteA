import { test, expect } from '@playwright/test';

test('navigate from Services to Client Work', async ({ page }) => {
  await page.goto('https://www.epam.com/');
  await expect(page).toHaveTitle(/EPAM/i);

  const servicesLink = page.getByRole('link', { name: 'Services' });
  await servicesLink.hover();
  await servicesLink.click();

  await page.getByRole('link', { name: 'Explore Our Client Work' }).click();

  await expect(page.getByText('Client Work', { exact: true })).toBeVisible();
});

// Generated from the requested user flow.