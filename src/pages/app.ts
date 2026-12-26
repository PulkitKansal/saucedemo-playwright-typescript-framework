import { Page, expect } from "@playwright/test";
import { LoginPage } from "./login.page";
import { InventoryPage } from "./inventory.page";
import { CartPage } from "./cart.page";
import { CheckoutPage } from "./checkout.page";

export class SauceDemo {
  readonly loginPage: LoginPage;
  readonly inventory: InventoryPage;
  readonly cart: CartPage;
  readonly checkout: CheckoutPage;

  constructor(readonly page: Page, readonly baseURL: string) {
    this.loginPage = new LoginPage(page);
    this.inventory = new InventoryPage(page);
    this.cart = new CartPage(page);
    this.checkout = new CheckoutPage(page);
  }

  async login(username = "standard_user", password = process.env.PASSWORD ?? "secret_sauce"): Promise<void> {
    await this.loginPage.open();
    await this.loginPage.login(username, password);
  }

  async logout(): Promise<void> {
    await this.page.locator("#react-burger-menu-btn").click();
    await this.page.locator("#logout_sidebar_link").click();
    await expect(this.loginPage.submit).toBeVisible();
  }
}
