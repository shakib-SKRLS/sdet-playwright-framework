import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page object covering the SauceDemo checkout flow:
 * step one (customer details) → step two (order overview) → complete.
 */
export class CheckoutPage extends BasePage {
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly postalCodeInput: Locator;
  private readonly continueButton: Locator;
  private readonly errorMessage: Locator;
  private readonly itemTotalLabel: Locator;
  private readonly finishButton: Locator;
  private readonly confirmationHeader: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.getByTestId('firstName');
    this.lastNameInput = page.getByTestId('lastName');
    this.postalCodeInput = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.errorMessage = page.getByTestId('error');
    this.itemTotalLabel = page.getByTestId('subtotal-label');
    this.finishButton = page.getByTestId('finish');
    this.confirmationHeader = page.getByTestId('complete-header');
  }

  async fillDetails(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async continue(): Promise<void> {
    await this.continueButton.click();
  }

  /** The error banner shown when checkout details are invalid. */
  error(): Locator {
    return this.errorMessage;
  }

  /** "Item total: $X" on the overview page, parsed to a number. */
  async itemTotal(): Promise<number> {
    const text = await this.itemTotalLabel.textContent();
    if (!text) {
      throw new Error('Item total label had no text');
    }
    return parseFloat(text.replace('Item total: $', ''));
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }

  /** The "Thank you for your order!" header on the completion page. */
  confirmation(): Locator {
    return this.confirmationHeader;
  }
}
