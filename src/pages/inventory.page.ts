import { expect, Page } from "@playwright/test";

export const PRODUCTS = [
  "Sauce Labs Backpack",
  "Sauce Labs Bike Light",
  "Sauce Labs Bolt T-Shirt",
  "Sauce Labs Fleece Jacket",
  "Sauce Labs Onesie",
  "Test.allTheThings() T-Shirt (Red)"
] as const;

export class InventoryPage {
  constructor(private readonly page: Page) {}

  get list() {
    return this.page.locator(".inventory_list");
  }

  get items() {
    return this.page.locator(".inventory_item");
  }

  get badge() {
    return this.page.locator(".shopping_cart_badge");
  }

  async expectLoaded(timeout = 15_000): Promise<void> {
    await expect(this.page).toHaveURL(/inventory\.html/, { timeout });
    await expect(this.list).toBeVisible({ timeout });
    await expect(this.items.first()).toBeVisible({ timeout });
  }

  async names(): Promise<string[]> {
    return this.page.locator(".inventory_item_name").allTextContents();
  }

  async prices(): Promise<number[]> {
    const values = await this.page.locator(".inventory_item_price").allTextContents();
    return values.map((value) => Number(value.replace("$", "")));
  }

  async sort(option: "az" | "za" | "lohi" | "hilo"): Promise<void> {
    await this.page.locator('[data-test="product-sort-container"]').selectOption(option);
  }

  async openProduct(name: string): Promise<void> {
    await this.page.locator(".inventory_item").filter({ hasText: name }).locator(".inventory_item_name").click();
    await expect(this.page.locator(".inventory_details_name")).toHaveText(name);
  }

  async add(slug: string): Promise<void> {
    await this.page.locator(`[data-test="add-to-cart-${slug}"]`).click();
    await expect(this.page.locator(`[data-test="remove-${slug}"]`)).toBeVisible();
  }

  async remove(slug: string): Promise<void> {
    await this.page.locator(`[data-test="remove-${slug}"]`).click();
    await expect(this.page.locator(`[data-test="add-to-cart-${slug}"]`)).toBeVisible();
  }

  async badgeCount(): Promise<number> {
    return this.badge.count();
  }
}
