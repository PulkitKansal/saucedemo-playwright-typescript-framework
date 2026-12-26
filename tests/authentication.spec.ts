import { test, expect } from "../src/fixtures/test";

const USERS = ["standard_user", "problem_user", "performance_glitch_user", "error_user", "visual_user"];

test.describe("Authentication", () => {
  for (const username of USERS) {
    test(`valid demo persona can log in: ${username} @smoke`, async ({ app }) => {
      await app.login(username);
      await app.inventory.expectLoaded(username === "performance_glitch_user" ? 30_000 : 15_000);
    });
  }

  test("locked out user is rejected", async ({ app }) => {
    await app.login("locked_out_user");
    await expect(app.loginPage.error).toContainText("locked out");
    await expect(app.page).toHaveURL(/\/$/);
  });

  const invalidCredentials: [string, string][] = [
    ["invalid_user", "secret_sauce"],
    ["standard_user", "wrong_password"],
    ["", "secret_sauce"],
    ["standard_user", ""],
    ["", ""],
    ["unknown", "unknown"]
  ];

  for (const [username, password] of invalidCredentials) {
    test(`invalid login is rejected (${username || "blank"} / ${password || "blank"})`, async ({ app }) => {
      await app.login(username, password);
      await expect(app.loginPage.error).toBeVisible();
      await expect(app.page).toHaveURL(/\/$/);
    });
  }

  test("login error can be dismissed", async ({ app }) => {
    await app.login("", "secret_sauce");
    await app.page.locator('[data-test="error-button"]').click();
    await expect(app.loginPage.error).toHaveCount(0);
  });

  test("password field masks input", async ({ app }) => {
    await app.loginPage.open();
    await expect(app.loginPage.password).toHaveAttribute("type", "password");
  });

  test("login page has expected controls", async ({ app }) => {
    await app.loginPage.open();
    await expect(app.loginPage.username).toBeVisible();
    await expect(app.loginPage.password).toBeVisible();
    await expect(app.loginPage.submit).toBeEnabled();
  });
});
