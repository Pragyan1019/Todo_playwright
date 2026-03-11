import { test, expect } from '@playwright/test';

test('Todo demo test', async ({ page }) => {
  await page.goto('https://todomvc.com/examples/react/dist/');
  await page.getByTestId('text-input').click();
  await page.getByTestId('text-input').fill('Buy Groceries');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('Go to walk');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('read books');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('do yoga');
  await page.getByTestId('text-input').press('Enter');
  await page.getByRole('listitem').filter({ hasText: 'Buy Groceries' }).getByTestId('todo-item-toggle').check();
  await page.getByRole('listitem').filter({ hasText: 'Go to walk' }).getByTestId('todo-item-toggle').check();
  await page.getByRole('link', { name: 'Active' }).click();
  await page.getByRole('link', { name: 'Completed' }).click();
  await page.getByRole('button', { name: '×' }).click();
  await page.getByRole('link', { name: 'All' }).click();
  await expect(page.getByText('read books')).toBeVisible();
  await page.getByRole('link', { name: 'Active' }).click();
  await expect(page.getByTestId('todo-list')).toContainText('read books');
  await page.getByRole('button', { name: 'Clear completed' }).click();
});