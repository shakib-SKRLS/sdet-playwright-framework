import { Page } from '@playwright/test';

/**
 * Base class for all page objects.
 * Holds the shared navigation / waiting helpers so each concrete
 * page object only describes its own elements and actions.
 */
export abstract class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /** Navigate to a path relative to the configured baseURL. */
  async goto(path = '/'): Promise<void> {
    await this.page.goto(path);
  }

  /** Current page URL (useful for navigation assertions). */
  url(): string {
    return this.page.url();
  }

  /** Wait until the page reaches the given load state. */
  async waitForLoad(state: 'load' | 'domcontentloaded' | 'networkidle' = 'domcontentloaded'): Promise<void> {
    await this.page.waitForLoadState(state);
  }
}
