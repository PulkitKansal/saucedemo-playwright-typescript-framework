import { expect, Locator, Page } from "@playwright/test";

export class BasePage {
  constructor(protected readonly page: Page) {}

  locator(selector: string): Locator {
    return this.page.locator(selector);
  }

  async expectUrl(url: RegExp): Promise<void> {
    await expect(this.page).toHaveURL(url);
  }
}
