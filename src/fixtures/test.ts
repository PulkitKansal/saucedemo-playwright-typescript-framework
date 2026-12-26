import { test as base, expect } from "@playwright/test";
import { SauceDemo } from "../pages/app";

type Fixtures = {
  app: SauceDemo;
  loggedIn: SauceDemo;
};

export const test = base.extend<Fixtures>({
  app: async ({ page, baseURL }, use) => {
    const app = new SauceDemo(page, baseURL ?? "https://www.saucedemo.com");
    await use(app);
  },
  loggedIn: async ({ app }, use) => {
    await app.login();
    await app.inventory.expectLoaded();
    await use(app);
  }
});

export { expect };
