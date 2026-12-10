const { test, expect } = require('@playwright/test');
const path = require('path');

const app = 'file://' + path.join(__dirname, '..', 'index.html');

test('I can add a task', async ({ page }) => {
  await page.goto(app);
  await page.fill('#task-input', 'Buy milk');
  await page.press('#task-input', 'Enter');
  await expect(page.locator('.task-text')).toHaveText(['Buy milk']);
});

test('I can tick a task as done', async ({ page }) => {
  await page.goto(app);
  await page.fill('#task-input', 'Call mom');
  await page.press('#task-input', 'Enter');
  await page.locator('.task input[type="checkbox"]').check();
  await expect(page.locator('.task')).toHaveClass(/done/);
});

test('I can delete a task', async ({ page }) => {
  await page.goto(app);
  await page.fill('#task-input', 'Wash dishes');
  await page.press('#task-input', 'Enter');
  await page.click('.delete-button');
  await expect(page.locator('.task')).toHaveCount(0);
});
