import { test, expect } from '../../fixtures/test-fixtures';
import users from '../../data/users.json';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('valid credentials land on the inventory page @smoke', async ({ page, loginPage, inventoryPage }) => {
    await loginPage.login('standard_user', users.password);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.products()).toHaveCount(6);
  });

  // Data-driven: every user listed as valid in data/users.json must be able to log in.
  for (const user of users.validUsers) {
    test(`data-driven: ${user.username} (${user.description}) can log in`, async ({ page, loginPage }) => {
      await loginPage.login(user.username, users.password);

      // performance_glitch_user is deliberately slow, so allow extra time.
      await expect(page).toHaveURL(/inventory\.html/, { timeout: 15_000 });
    });
  }

  // Data-driven negative cases: wrong password and unknown user.
  for (const attempt of users.invalidCredentials) {
    test(`data-driven: login rejected for ${attempt.username} with a bad credential`, async ({ loginPage }) => {
      await loginPage.login(attempt.username, attempt.password);

      await expect(loginPage.error()).toBeVisible();
      await expect(loginPage.error()).toHaveText(attempt.expectedError);
    });
  }

  test('locked_out_user sees the locked-out error', async ({ loginPage }) => {
    await loginPage.login(users.lockedOutUser.username, users.password);

    await expect(loginPage.error()).toBeVisible();
    await expect(loginPage.error()).toHaveText(users.lockedOutUser.expectedError);
  });

  test('empty username shows a validation error', async ({ loginPage }) => {
    await loginPage.login('', users.password);

    await expect(loginPage.error()).toBeVisible();
    await expect(loginPage.error()).toHaveText('Epic sadface: Username is required');
  });

  test('empty password shows a validation error', async ({ loginPage }) => {
    await loginPage.login('standard_user', '');

    await expect(loginPage.error()).toBeVisible();
    await expect(loginPage.error()).toHaveText('Epic sadface: Password is required');
  });
});
