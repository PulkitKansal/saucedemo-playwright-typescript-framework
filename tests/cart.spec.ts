import { test, expect } from "../src/fixtures/test";

test.describe("Shopping cart", () => {
  test("add single item and verify cart @smoke", async ({ loggedIn }) => {
    await loggedIn.inventory.add("sauce-labs-backpack");
    await expect(loggedIn.inventory.badge).toHaveText("1");
    await loggedIn.cart.open();
    await expect(loggedIn.cart.items).toHaveCount(1);
    expect(await loggedIn.cart.names()).toEqual(["Sauce Labs Backpack"]);
  });

  test("add multiple different items", async ({ loggedIn }) => {
    for (const slug of ["sauce-labs-backpack", "sauce-labs-bike-light", "sauce-labs-onesie"]) {
      await loggedIn.inventory.add(slug);
    }
    await expect(loggedIn.inventory.badge).toHaveText("3");
    await loggedIn.cart.open();
    await expect(loggedIn.cart.items).toHaveCount(3);
  });

  test("remove item from inventory", async ({ loggedIn }) => {
    await loggedIn.inventory.add("sauce-labs-backpack");
    await loggedIn.inventory.remove("sauce-labs-backpack");
    await expect(loggedIn.inventory.badge).toHaveCount(0);
  });

  test("remove item from cart", async ({ loggedIn }) => {
    await loggedIn.inventory.add("sauce-labs-backpack");
    await loggedIn.cart.open();
    await loggedIn.page.locator('[data-test="remove-sauce-labs-backpack"]').click();
    await expect(loggedIn.cart.items).toHaveCount(0);
  });

  test("cart badge updates after each add and remove", async ({ loggedIn }) => {
    await loggedIn.inventory.add("sauce-labs-backpack");
    await expect(loggedIn.inventory.badge).toHaveText("1");
    await loggedIn.inventory.add("sauce-labs-bike-light");
    await expect(loggedIn.inventory.badge).toHaveText("2");
    await loggedIn.inventory.remove("sauce-labs-backpack");
    await expect(loggedIn.inventory.badge).toHaveText("1");
  });

  test("continue shopping returns to inventory", async ({ loggedIn }) => {
    await loggedIn.cart.open();
    await loggedIn.page.locator('[data-test="continue-shopping"]').click();
    await expect(loggedIn.page).toHaveURL(/inventory\.html/);
  });

  test("cart remains available when navigating between pages", async ({ loggedIn }) => {
    await loggedIn.inventory.add("sauce-labs-backpack");
    await loggedIn.cart.open();
    await loggedIn.page.locator('[data-test="continue-shopping"]').click();
    await expect(loggedIn.inventory.badge).toHaveText("1");
  });

  test("checkout button from empty cart opens checkout @edge", async ({ loggedIn }) => {
    await loggedIn.cart.open();
    await loggedIn.page.locator('[data-test="checkout"]').click();
    await expect(loggedIn.page).toHaveURL(/checkout-step-one\.html/);
  });
});
