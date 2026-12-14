import { test, expect } from '../../fixtures/test-fixtures';
import users from '../../data/users.json';
import catalog from '../../data/products.json';

test.describe('Inventory', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('standard_user', users.password);
  });

  test('lists the full product catalog @smoke', async ({ inventoryPage }) => {
    await expect(inventoryPage.products()).toHaveCount(catalog.expectedProductCount);
  });

  test('product names and prices match the expected catalog', async ({ inventoryPage }) => {
    const names = await inventoryPage.productNames();
    const prices = await inventoryPage.productPrices();

    expect(names).toEqual(catalog.products.map((p) => p.name));
    expect(prices).toEqual(catalog.products.map((p) => p.price));
  });

  test('adding an item updates the cart badge', async ({ inventoryPage }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');

    await expect(inventoryPage.badge()).toHaveText('1');
  });

  test('removing the item clears the cart badge', async ({ inventoryPage }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await expect(inventoryPage.badge()).toHaveText('1');

    await inventoryPage.removeFromCart('Sauce Labs Backpack');

    await expect(inventoryPage.badge()).toHaveCount(0);
  });

  test('sorting by price low-to-high reorders prices ascending', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');

    const prices = await inventoryPage.productPrices();
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
    // Cheapest product first, most expensive last.
    expect(prices[0]).toBe(7.99);
    expect(prices[prices.length - 1]).toBe(49.99);
  });
});
