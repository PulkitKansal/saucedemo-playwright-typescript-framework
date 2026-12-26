import { test, expect } from "../src/fixtures/test";

test.describe("Navigation and session", () => {
  test("menu contains all expected links", async ({ loggedIn }) => {
    await loggedIn.page.locator("#react-burger-menu-btn").click();
    await expect(loggedIn.page.locator("#react-burger-cross-btn")).toBeVisible();
    for (const selector of ["#inventory_sidebar_link", "#about_sidebar_link", "#logout_sidebar_link", "#reset_sidebar_link"]) {
      await expect(loggedIn.page.locator(selector)).toBeVisible();
    }
  });

  test("logout returns to login page", async ({ loggedIn }) => {
    await loggedIn.logout();
    await expect(loggedIn.loginPage.submit).toBeVisible();
  });

  test("logout prevents back navigation to inventory", async ({ loggedIn }) => {
    await loggedIn.logout();
    await loggedIn.page.goBack();
    await expect(loggedIn.loginPage.submit).toBeVisible();
  });

  test("reset app state clears cart", async ({ loggedIn }) => {
    await loggedIn.inventory.add("sauce-labs-backpack");
    await loggedIn.page.locator("#react-burger-menu-btn").click();
    await loggedIn.page.locator("#reset_sidebar_link").click();
    await loggedIn.page.locator("#react-burger-cross-btn").click();
    await expect(loggedIn.inventory.badge).toHaveCount(0);
  });

  test("inventory sidebar link keeps user on inventory", async ({ loggedIn }) => {
    await loggedIn.page.locator("#react-burger-menu-btn").click();
    await loggedIn.page.locator("#inventory_sidebar_link").click();
    await expect(loggedIn.page).toHaveURL(/inventory\.html/);
  });

  test("about link opens Sauce Labs site", async ({ loggedIn }) => {
    await loggedIn.page.locator("#react-burger-menu-btn").click();
    const aboutLink = loggedIn.page.locator("#about_sidebar_link");
    const href = await aboutLink.getAttribute("href");
    expect(href).toContain("saucelabs.com");
  });

  test("direct inventory URL without login redirects to login", async ({ app }) => {
    await app.page.goto(`${app.baseURL}/inventory.html`);
    await expect(app.loginPage.submit).toBeVisible();
  });

  test("direct cart URL without login redirects to login", async ({ app }) => {
    await app.page.goto(`${app.baseURL}/cart.html`);
    await expect(app.loginPage.submit).toBeVisible();
  });
});
