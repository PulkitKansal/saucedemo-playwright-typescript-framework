import { expect, Page } from "@playwright/test";

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  async start(): Promise<void> {
    await this.page.locator('[data-test="checkout"]').click();
    await expect(this.page).toHaveURL(/checkout-step-one\.html/);
  }

  async fillCustomer(first = "Pulkit", last = "Tester", postal = "160001"): Promise<void> {
    await this.page.locator('[data-test="firstName"]').fill(first);
    await this.page.locator('[data-test="lastName"]').fill(last);
    await this.page.locator('[data-test="postalCode"]').fill(postal);
  }

  async continueToSummary(): Promise<void> {
    await this.page.locator('[data-test="continue"]').click();
    await expect(this.page).toHaveURL(/checkout-step-two\.html/);
  }

  async finish(): Promise<void> {
    await this.page.locator('[data-test="finish"]').click();
    await expect(this.page).toHaveURL(/checkout-complete\.html/);
  }
}
