import { test, expect } from "../src/fixtures/test";

async function addBackpackAndStartCheckout(app: import("../src/pages/app").SauceDemo) {
  await app.login();
  await app.inventory.expectLoaded();
  await app.inventory.add("sauce-labs-backpack");
  await app.cart.open();
  await app.checkout.start();
}

test.describe("Checkout", () => {
  test("checkout happy path and order confirmation @smoke", async ({ app }) => {
    await addBackpackAndStartCheckout(app);
    await app.checkout.fillCustomer();
    await app.checkout.continueToSummary();
    await expect(app.page.locator(".cart_item")).toHaveCount(1);
    await app.checkout.finish();
    await expect(app.page.locator(".complete-header")).toHaveText("Thank you for your order!");
    await expect(app.page.locator(".complete-text")).toBeVisible();
  });

  const requiredFields: [string, string, string, string][] = [
    ["", "Tester", "160001", "First Name is required"],
    ["Pulkit", "", "160001", "Last Name is required"],
    ["Pulkit", "Tester", "", "Postal Code is required"],
    ["", "", "", "First Name is required"]
  ];

  for (const [first, last, postal, error] of requiredFields) {
    test(`required field validation: ${error} (${first || "blank"}-${last || "blank"})`, async ({ app }) => {
      await addBackpackAndStartCheckout(app);
      await app.checkout.fillCustomer(first, last, postal);
      await app.page.locator('[data-test="continue"]').click();
      await expect(app.page.locator('[data-test="error"]')).toContainText(error);
      await expect(app.page).toHaveURL(/checkout-step-one\.html/);
    });
  }

  const validCustomers: [string, string, string][] = [
    ["A", "B", "1"],
    ["Pulkit-123", "Tester_456", "160001-ABC"],
    ["李", "测试", "00000"],
    ["A".repeat(80), "B".repeat(80), "9".repeat(20)]
  ];

  for (const [first, last, postal] of validCustomers) {
    test(`checkout accepts nonempty customer values (${first.slice(0, 12)})`, async ({ app }) => {
      await addBackpackAndStartCheckout(app);
      await app.checkout.fillCustomer(first, last, postal);
      await app.checkout.continueToSummary();
      await expect(app.page).toHaveURL(/checkout-step-two\.html/);
    });
  }

  test("checkout subtotal, tax and total are consistent", async ({ app }) => {
    await app.login();
    await app.inventory.expectLoaded();
    await app.inventory.add("sauce-labs-backpack");
    await app.inventory.add("sauce-labs-bike-light");
    await app.cart.open();
    await app.checkout.start();
    await app.checkout.fillCustomer();
    await app.checkout.continueToSummary();
    const subtotalText = await app.page.locator(".summary_subtotal_label").innerText();
    const taxText = await app.page.locator(".summary_tax_label").innerText();
    const totalText = await app.page.locator(".summary_total_label").innerText();
    const subtotal = Number(subtotalText.split("$")[1]);
    const tax = Number(taxText.split("$")[1]);
    const total = Number(totalText.split("$")[1]);
    const prices = (await app.page.locator(".inventory_item_price").allTextContents()).map(v => Number(v.replace("$", "")));
    expect(Number(subtotal.toFixed(2))).toBe(Number(prices.reduce((a, b) => a + b, 0).toFixed(2)));
    expect(Number((subtotal + tax).toFixed(2))).toBe(Number(total.toFixed(2)));
  });

  test("cancel checkout information returns to cart", async ({ app }) => {
    await addBackpackAndStartCheckout(app);
    await app.page.locator('[data-test="cancel"]').click();
    await expect(app.page).toHaveURL(/cart\.html/);
  });

  test("cancel checkout overview returns to inventory", async ({ app }) => {
    await addBackpackAndStartCheckout(app);
    await app.checkout.fillCustomer();
    await app.checkout.continueToSummary();
    await app.page.locator('[data-test="cancel"]').click();
    await expect(app.page).toHaveURL(/inventory\.html/);
  });

  test("order confirmation has back home action", async ({ app }) => {
    await addBackpackAndStartCheckout(app);
    await app.checkout.fillCustomer();
    await app.checkout.continueToSummary();
    await app.checkout.finish();
    await app.page.locator('[data-test="back-to-products"]').click();
    await expect(app.page).toHaveURL(/inventory\.html/);
  });
});
