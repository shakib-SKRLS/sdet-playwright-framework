import { test, expect } from '../../fixtures/test-fixtures';
import users from '../../data/users.json';

test.describe('Checkout', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('standard_user', users.password);
  });

  test('end-to-end: two items from login to order confirmation @smoke', async ({
    page,
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    const first = { name: 'Sauce Labs Backpack', price: 29.99 };
    const second = { name: 'Sauce Labs Bike Light', price: 9.99 };

    await inventoryPage.addToCart(first.name);
    await inventoryPage.addToCart(second.name);
    await expect(inventoryPage.badge()).toHaveText('2');

    await inventoryPage.openCart();
    await expect(page).toHaveURL(/cart\.html/);
    expect(await cartPage.itemCount()).toBe(2);
    expect(await cartPage.itemNames()).toEqual([first.name, second.name]);

    await cartPage.proceedToCheckout();
    await checkoutPage.fillDetails('Shakib', 'Khan', '110001');
    await checkoutPage.continue();

    await expect(page).toHaveURL(/checkout-step-two\.html/);
    const expectedTotal = first.price + second.price;
    expect(await checkoutPage.itemTotal()).toBeCloseTo(expectedTotal, 2);

    await checkoutPage.finish();
    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(checkoutPage.confirmation()).toHaveText('Thank you for your order!');
  });

  test('missing postal code shows a validation error', async ({ inventoryPage, cartPage, checkoutPage }) => {
    await inventoryPage.addToCart('Sauce Labs Onesie');
    await inventoryPage.openCart();
    await cartPage.proceedToCheckout();

    await checkoutPage.fillDetails('Shakib', 'Khan', '');
    await checkoutPage.continue();

    await expect(checkoutPage.error()).toBeVisible();
    await expect(checkoutPage.error()).toHaveText('Error: Postal Code is required');
  });

  test('missing first name shows a validation error', async ({ inventoryPage, cartPage, checkoutPage }) => {
    await inventoryPage.addToCart('Sauce Labs Onesie');
    await inventoryPage.openCart();
    await cartPage.proceedToCheckout();

    await checkoutPage.fillDetails('', 'Khan', '110001');
    await checkoutPage.continue();

    await expect(checkoutPage.error()).toBeVisible();
    await expect(checkoutPage.error()).toHaveText('Error: First Name is required');
  });
});
