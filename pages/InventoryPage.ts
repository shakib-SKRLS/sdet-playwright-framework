import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

/** Page object for the SauceDemo product listing page (/inventory.html). */
export class InventoryPage extends BasePage {
  private readonly items: Locator;
  private readonly cartBadge: Locator;
  private readonly cartLink: Locator;
  private readonly sortDropdown: Locator;

  constructor(page: Page) {
    super(page);
    this.items = page.getByTestId('inventory-item');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.sortDropdown = page.getByTestId('product-sort-container');
  }

  async open(): Promise<void> {
    await this.goto('/inventory.html');
  }

  /** All product cards on the page. */
  products(): Locator {
    return this.items;
  }

  async productCount(): Promise<number> {
    return this.items.count();
  }

  /** Names of all products, in display order. */
  async productNames(): Promise<string[]> {
    return this.page.getByTestId('inventory-item-name').allTextContents();
  }

  /** Prices of all products as numbers, in display order. */
  async productPrices(): Promise<number[]> {
    const texts = await this.page.getByTestId('inventory-item-price').allTextContents();
    return texts.map((text) => parseFloat(text.replace('$', '')));
  }

  /** Add a product to the cart by its exact display name. */
  async addToCart(productName: string): Promise<void> {
    const card = this.items.filter({ hasText: productName });
    await card.getByRole('button', { name: 'Add to cart' }).click();
  }

  /** Remove a product from the cart by its exact display name. */
  async removeFromCart(productName: string): Promise<void> {
    const card = this.items.filter({ hasText: productName });
    await card.getByRole('button', { name: 'Remove' }).click();
  }

  /** Cart badge locator (count of items currently in the cart). */
  badge(): Locator {
    return this.cartBadge;
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  /**
   * Sort the product list.
   * SauceDemo options: 'az' (name A→Z), 'za' (name Z→A),
   * 'lohi' (price low→high), 'hilo' (price high→low).
   */
  async sortBy(option: 'az' | 'za' | 'lohi' | 'hilo'): Promise<void> {
    await this.sortDropdown.selectOption(option);
  }
}
