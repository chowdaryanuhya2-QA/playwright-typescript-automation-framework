import { test, expect } from '@fixtures/pageFixtures';
import { users } from '@data/users';

test.describe('Login', () => {
  test('standard user can log in and reach the inventory page', async ({ loginPage, inventoryPage, page }) => {
    await loginPage.login(users.standard.username, users.standard.password);

    await expect(page).toHaveURL(/inventory\.html/);
    expect(await inventoryPage.isLoaded()).toBe(true);
    expect(await inventoryPage.itemCount()).toBeGreaterThan(0);
  });

  test('locked out user sees an error and stays on the login page', async ({ loginPage, page }) => {
    await loginPage.login(users.lockedOut.username, users.lockedOut.password);

    const error = await loginPage.getErrorMessage();
    expect(error).toContain('locked out');
    await expect(page).toHaveURL(/saucedemo\.com\/?$/);
  });

  test('invalid credentials show a validation error', async ({ loginPage }) => {
    await loginPage.login('invalid_user', 'wrong_password');

    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Username and password do not match');
  });
});
