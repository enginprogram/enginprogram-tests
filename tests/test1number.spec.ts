import { test, expect } from '@playwright/test';

test('change number', async ({ page }) => {
  await page.goto('https://dev-staff.enginprogram.org/#/login');
  await page.locator('input[name="email"]').fill('admindev@enginprogram.org');
  await page.locator('input[name="password"]').fill('ENGinPass2025!');
  await page.locator('input[name="password"]').press('Enter');
  await page.locator('a[href="#/team"]').click();
  await page.getByText('edit').first().click();
  await page.getByPlaceholder('Phone').fill('123456789');

  const responsePromise = page.waitForResponse(
    (res) => res.url().includes('/admin/staff/') && res.request().method() === 'PATCH',
  );
  await page.getByRole('button', { name: 'Change' }).click();
  const response = await responsePromise;

  expect(response.status()).toBe(201);
  expect(response.request().postData()).toContain('123456789');
});

test('change name', async ({ page }) => {
  await page.goto('https://dev-staff.enginprogram.org/#/login');
  await page.locator('input[name="email"]').fill('admindev@enginprogram.org');
  await page.locator('input[name="password"]').fill('ENGinPass2025!');
  await page.locator('input[name="password"]').press('Enter');
  await page.locator('a[href="#/team"]').click();
  await page.getByText('edit').first().click();
  await page.getByPlaceholder('First Name').fill('Kate Test');
  const responsePromise = page.waitForResponse(
    (res) => res.url().includes('/admin/staff/') && res.request().method() === 'PATCH',
  );

  await page.getByRole('button', { name: 'Change' }).click();
  const response = await responsePromise;

  expect(response.status()).toBe(201);
  expect(response.request().postData()).toContain('Kate Test');
});
