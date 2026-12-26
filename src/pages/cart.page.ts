import { expect, Page } from "@playwright/test";

export class CartPage {
  constructor(private readonly page: Page) {}

  get items() {
    return this.page.locator(".cart_item");
  }

  async open(): Promise<void> {
    await this.page.locator(".shopping_cart_link").click();
    await expect(this.page).toHaveURL(/cart\.html/);
  }

  async names(): Promise<string[]> {
    return this.page.locator(".inventory_item_name").allTextContents();
  }
}
