import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

/** Page object for the SauceDemo cart page (/cart.html). */
export class CartPage extends BasePage {
  private readonly items: Locator;
  private readonly checkoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.items = page.getByTestId('inventory-item');
    this.checkoutButton = page.getByTestId('checkout');
  }

  /** All cart line items. */
  cartItems(): Locator {
    return this.items;
  }

  async itemCount(): Promise<number> {
    return this.items.count();
  }

  /** Names of the products in the cart, in display order. */
  async itemNames(): Promise<string[]> {
    return this.page.getByTestId('inventory-item-name').allTextContents();
  }

  /** Prices of the products in the cart as numbers. */
  async itemPrices(): Promise<number[]> {
    const texts = await this.page.getByTestId('inventory-item-price').allTextContents();
    return texts.map((text) => parseFloat(text.replace('$', '')));
  }

  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
