import { Page, expect } from "@playwright/test";

export class LoginPage {
  constructor(private readonly page: Page) {}

  get username() {
    return this.page.locator('[data-test="username"]');
  }

  get password() {
    return this.page.locator('[data-test="password"]');
  }

  get submit() {
    return this.page.locator('[data-test="login-button"]');
  }

  get error() {
    return this.page.locator('[data-test="error"]');
  }

  async open() {
    await this.page.goto("/");
  }

  async login(username: string, password: string) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.submit.click();
  }

  async expectError() {
    await expect(this.error).toBeVisible();
  }
}
