# Test Case Catalogue — SauceDemo TypeScript + Playwright

## 1. Overview

This document describes the functional test coverage implemented in the SauceDemo TypeScript + Playwright automation framework.

The framework contains **59 automated UI test scenarios** distributed across five functional areas:

1. Authentication
2. Inventory and Products
3. Shopping Cart
4. Checkout
5. Navigation and Session Management

The test suite validates user-visible application behaviour using Playwright browser automation and web-first assertions.

### Application Under Test

- Application: SauceDemo
- URL: https://www.saucedemo.com/
- Automation Framework: Playwright Test
- Programming Language: TypeScript
- Browser Coverage: Chromium, Firefox and WebKit

---

## 2. Test Coverage Summary

| Functional Area | Scenarios | Coverage |
|---|---:|---|
| Authentication | 15 | Login, user personas, credential validation and login controls |
| Inventory & Products | 15 | Product listing, sorting, product details and cart interactions |
| Shopping Cart | 8 | Cart operations, item persistence and navigation |
| Checkout | 13 | Customer information, validation, order totals and confirmation |
| Navigation & Session | 8 | Menu navigation, logout, session behaviour and route protection |
| **Total** | **59** | **Automated UI regression scenarios** |

---

## 3. Authentication Testing

**Total scenarios: 15**

Validates authentication behaviour, user personas, invalid credentials and login-page controls.

| ID | Test Scenario | Expected Behaviour |
|---|---|---|
| AUTH-01 | Login using standard user | User successfully accesses inventory |
| AUTH-02 | Login using problem user | User successfully accesses inventory |
| AUTH-03 | Login using performance glitch user | User successfully accesses inventory |
| AUTH-04 | Login using error user | User successfully accesses inventory |
| AUTH-05 | Login using visual user | User successfully accesses inventory |
| AUTH-06 | Login using locked-out user | Appropriate locked-out error is displayed |
| AUTH-07 | Invalid username and password combination 1 | Login is rejected |
| AUTH-08 | Invalid username and password combination 2 | Login is rejected |
| AUTH-09 | Invalid username and password combination 3 | Login is rejected |
| AUTH-10 | Invalid username and password combination 4 | Login is rejected |
| AUTH-11 | Invalid username and password combination 5 | Login is rejected |
| AUTH-12 | Invalid username and password combination 6 | Login is rejected |
| AUTH-13 | Dismiss login error message | Error message is dismissed |
| AUTH-14 | Password field masking | Password characters are masked |
| AUTH-15 | Login page controls and visibility | Required login controls are displayed correctly |

---

## 4. Inventory and Product Testing

**Total scenarios: 15**

Validates product availability, sorting functionality, product details and add-to-cart interactions.

| ID | Test Scenario | Expected Behaviour |
|---|---|---|
| INV-01 | Verify product listing | Six products are displayed |
| INV-02 | Sort products by name A to Z | Products appear alphabetically |
| INV-03 | Sort products by name Z to A | Products appear in reverse alphabetical order |
| INV-04 | Sort products by price low to high | Products appear in ascending price order |
| INV-05 | Sort products by price high to low | Products appear in descending price order |
| INV-06 | Verify product detail content | Selected product information is displayed |
| INV-07 | Open product detail — Backpack | Correct product details are displayed |
| INV-08 | Open product detail — Bike Light | Correct product details are displayed |
| INV-09 | Open product detail — Bolt T-Shirt | Correct product details are displayed |
| INV-10 | Open product detail — Fleece Jacket | Correct product details are displayed |
| INV-11 | Open product detail — Onesie | Correct product details are displayed |
| INV-12 | Open product detail — Red T-Shirt | Correct product details are displayed |
| INV-13 | Verify empty cart badge | Cart badge is absent when no products are added |
| INV-14 | Add product to cart from inventory | Add button changes to remove state |
| INV-15 | Add product to cart from product details | Product is added successfully |

---

## 5. Shopping Cart Testing

**Total scenarios: 8**

Validates shopping cart operations, product removal, badge updates and navigation.

| ID | Test Scenario | Expected Behaviour |
|---|---|---|
| CART-01 | Add a single product to cart | Selected product appears in cart |
| CART-02 | Add multiple products to cart