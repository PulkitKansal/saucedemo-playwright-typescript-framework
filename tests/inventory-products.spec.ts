import { test, expect } from "../src/fixtures/test";
import { PRODUCTS } from "../src/pages/inventory.page";

test.describe("Inventory and products", () => {
  test("inventory contains six expected products @smoke", async ({ loggedIn }) => {
    await expect(loggedIn.inventory.items).toHaveCount(6);
    expect(new Set(await loggedIn.inventory.names())).toEqual(new Set(PRODUCTS));
  });

  for (const [option, reverse] of [["az", false], ["za", true]] as const) {
    test(`sort products by name: ${option}`, async ({ loggedIn }) => {
      await loggedIn.inventory.sort(option);
      const names = await loggedIn.inventory.names();
      expect(names).toEqual([...names].sort((a, b) => reverse ? b.localeCompare(a) : a.localeCompare(b)));
    });
  }

  for (const [option, reverse] of [["lohi", false], ["hilo", true]] as const) {
    test(`sort products by price: ${option}`, async ({ loggedIn }) => {
      await loggedIn.inventory.sort(option);
      const prices = await loggedIn.inventory.prices();
      expect(prices).toEqual([...prices].sort((a, b) => reverse ? b - a : a - b));
    });
  }

  test("product detail shows name, description, price and image", async ({ loggedIn }) => {
    await loggedIn.inventory.openProduct("Sauce Labs Backpack");
    await expect(loggedIn.page.locator(".inventory_details_desc")).toBeVisible();
    await expect(loggedIn.page.locator(".inventory_details_price")).toBeVisible();
    await expect(loggedIn.page.locator(".inventory_details_img")).toBeVisible();
  });

  for (const product of PRODUCTS) {
    test(`each product detail opens and closes: ${product}`, async ({ loggedIn }) => {
      await loggedIn.inventory.openProduct(product);
      await expect(loggedIn.page.locator(".inventory_details_name")).toHaveText(product);
      await loggedIn.page.locator('[data-test="back-to-products"]').click();
      await expect(loggedIn.inventory.list).toBeVisible();
    });
  }

  test("inventory cart badge starts empty", async ({ loggedIn }) => {
    await expect(loggedIn.inventory.badge).toHaveCount(0);
  });

  test("add-to-cart button changes to remove", async ({ loggedIn }) => {
    await loggedIn.inventory.add("sauce-labs-backpack");
  });

  test("product can be added from detail page", async ({ loggedIn }) => {
    await loggedIn.inventory.openProduct("Sauce Labs Bike Light");
    await loggedIn.page.getByRole("button", { name: "Add to cart" }).click();
    await expect(loggedIn.inventory.badge).toHaveText("1");
  });
});
