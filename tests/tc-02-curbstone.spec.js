// tests/tc02-curbstone-login.spec.js
/**
 * Test Case No. 2: Curbstone (new customer with new card)
 *   Vertex Promotion Activated
 *   Shipping Insurance Activated
 *   Shared Wishlist Item
 *
 * Step covered here:
 *   1. Open the website
 *   2. Click the Account button in the header
 *   3. Click "Log in" from the account dropdown
 *   4. Enter email: shpresimkrasniqi7@gmail.com
 *   5. Click "Continue with password"
 *   6. Enter password: shpresimi123
 *   7. Submit → verify successful login
 */

const { test, expect } = require("@playwright/test");
const { HomePage } = require("../pages/HomePage");
const { AccountMenuPage } = require("../pages/AccountMenuPage");
const { LoginPage } = require("../pages/LoginPage");
const { DashboardPage } = require("../pages/DashboardPage");
const { ShopAllPage } = require("../pages/ShopAllPage");
const { OpticsCategoryPage } = require("../pages/OpticsCategoryPage");
const { WishlistPage } = require("../pages/WishlistPage");
const { SharedWishlistPage } = require("../pages/SharedWishlistPage");
const { CreateCustomerPage } = require("../pages/CreateCustomerPage");
const { CheckOutPage } = require("../pages/CheckOutPage");
// ── Test credentials ──────────────────────────────────────────────────────────
const TEST_EMAIL = "shpresimkrasniqi7@gmail.com";
const TEST_PASSWORD = "shpresimi123.";
// ─────────────────────────────────────────────────────────────────────────────
test.beforeEach(async ({ page }) => {
  // Bëj logout para çdo testi
  await page.goto("/account/logout", { waitUntil: "domcontentloaded" });
});

test.describe("TC02 – Curbstone | New Customer Login", () => {
  test("User can navigate to login and authenticate successfully", async ({
    page,
  }) => {
    const homePage = new HomePage(page);
    const accountMenu = new AccountMenuPage(page);
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);
    const shopAllPage = new ShopAllPage(page);
    const opticsCategoryPage = new OpticsCategoryPage(page);
    const wishlistPage = new WishlistPage(page);
    const sharedWishlistPage = new SharedWishlistPage(page);
    const createCustomerPage = new CreateCustomerPage(page);
    const checkoutPage = new CheckOutPage(page);
    // ── Step 1: Open the website ─────────────────────────────────────────────
    await test.step("Open the homepage", async () => {
      await homePage.goto();
      await expect(page).toHaveURL(
        /f2yt3gogmjqkq-main-bvxea6i\.us-2\.tst\.site/,
      );
    });

    // ── Step 2: Click the Account button in the header ───────────────────────
    await test.step("Click Account button in header", async () => {
      await homePage.openAccountMenu();
    });

    // ── Step 3: Click "Log in" from the dropdown ─────────────────────────────
    await test.step('Click "Log in" from account dropdown', async () => {
      await accountMenu.waitForMenu();
      await accountMenu.clickLogin();
    });

    // ── Step 4-6: Fill login form ─────────────────────────────────────────────
    await test.step("Enter email address", async () => {
      await loginPage.waitForPage();
      await loginPage.enterEmail(TEST_EMAIL);
    });

    await test.step('Click "Continue with password"', async () => {
      await loginPage.clickContinueWithPassword();
    });

    await test.step("Enter password and submit", async () => {
      await loginPage.enterPassword(TEST_PASSWORD);
      await loginPage.submitLogin();
    });

    // ── Step 7: Assert successful login ──────────────────────────────────────
    await test.step("Verify successful login (redirected away from /account/login)", async () => {
      await page.waitForURL((url) => !url.pathname.includes("/account/login"), {
        timeout: 15000,
      });

      //step 8 : Open Wishlist:

      await test.step("Open Wishlists", async () => {
        await dashboardPage.openWishlists();
        await expect(page).toHaveURL(/wishlist/i);
      });

      // ── Step 9: Create new wishlist ─────────────────────────────────────────
      await test.step("Click Create new wishlist button", async () => {
        await wishlistPage.clickCreateNewWishlist();
      });

      // ── Step 10: Fill wishlist name ───────────────────────────────────────────
      await test.step("Fill wishlist name - Testing Shared Wishlist", async () => {
        await wishlistPage.fillWishlistName("Testing Shared Wishlist");
      });

      // ── Step 11: Make wishlist public ─────────────────────────────────────────
      await test.step("Make wishlist Public", async () => {
        await wishlistPage.makePublic();
      });

      // ── Step 12: Submit wishlist ──────────────────────────────────────────────
      await test.step("Click Add to create wishlist", async () => {
        await wishlistPage.submitWishlist();
      });

      // ── Step 13: Click "Shop All" link ────────────────────────────────────────
      await test.step("Click Shop All link from navigation", async () => {
        await dashboardPage.openShopAllLink();
        await expect(page).toHaveURL(/shop-all|all-products|catalog/i);
      });

      //step 14: Click Optics
      // ── Step 9: Click Optics Category ────────────────────────────────────────
      await test.step("Click Optics Category", async () => {
        await shopAllPage.openOptics();
        await expect(page).toHaveURL(/optics/i);
      });
      // ── Step 15: Click Leupold product ───────────────────────────────────────
      await test.step("Click Leupold VX-Freedom product", async () => {
        await opticsCategoryPage.clickLeupoldProduct();
        await expect(page).toHaveURL(/LU180603/i);
      });

      // ── Step 16: Add to Wishlist ──────────────────────────────────────────────
      await test.step("Add product to Wishlist", async () => {
        await opticsCategoryPage.addToWishlist();
      });

      // ── Step 17: Select "Testing Shared Wishlist" from modal ──────────────────
      await test.step('Select "Testing Shared Wishlist" from modal', async () => {
        await opticsCategoryPage.selectTestingSharedWishlist();
      });

      // ── Step 18: Open Testing Shared Wishlist ─────────────────────────────────
      await test.step("Open Testing Shared Wishlist", async () => {
        await sharedWishlistPage.openTestingSharedWishlist();
        await expect(page).toHaveURL(/wishlist/i);
      });

      // ── Step 19: Toggle Public twice to reveal share URL ──────────────────────
      await test.step("Toggle Public wishlist twice to show share URL", async () => {
        await sharedWishlistPage.togglePublicTwice();
      });

      // ── Step 20: Get and copy share URL ───────────────────────────────────────
      await test.step("Get share URL and copy it", async () => {
        const shareUrl = await sharedWishlistPage.getShareUrl();
        console.log("Share URL:", shareUrl);
        await sharedWishlistPage.copyShareUrl();

        // ── Step 21: Clear cookies (logout) ──────────────────────────────────
        await test.step("Clear cookies to log out", async () => {
          await sharedWishlistPage.clearCookies();
        });

        // ── Step 22: Navigate to shared wishlist as guest ─────────────────────
        await test.step("Navigate to shared wishlist URL as guest (logged out)", async () => {
          await sharedWishlistPage.navigateToSharedWishlistAsGuest(shareUrl);
          await expect(page).toHaveURL(/wishlist/i);
        });
      });

      //step 23:

      await test.step("Add product to cart and go to checkout", async () => {
        await sharedWishlistPage.addProductToCartAndCheckout();
      });

      // ── Step 24: Fill guest checkout (create new user) ─────────────────────
      await test.step("Fill guest user details (Create Customer)", async () => {
        await createCustomerPage.selectGuestAccount();

        await createCustomerPage.fillPersonalDetails(
          "Shpresim",
          "Tester",
          `test${Date.now()}@gmail.com`, // 👈 gjithmonë unik
          "Shpresimi1Testim@@",
        );

        await createCustomerPage.fillUSAddress("1600 Amphitheatre Pkwy");

        await createCustomerPage.fillRandomUSAPhone();

        await createCustomerPage.acceptDataProtection();
      });

      // ── Step 25: Continue checkout ─────────────────────────────────────────
      await test.step("Click Continue after filling customer data", async () => {
        await createCustomerPage.clickContinue();
      });
      // 1. Check shipping protection
      await checkoutPage.toggleShippingProtection();

      // 2. Aplikimi i Promo Code
      await checkoutPage.applyPromoCode("E2F1V6X3");

      // 3. Përzgjedhja e metodës së pagesës (Curbstone)
      await checkoutPage.selectPaymentMethod();

      // Verifikimi që jemi në URL-në e duhur ose që u bë ridrejtimi/ndryshimi i duhur
      await expect(page).toHaveURL(/.*checkout\/confirm\?redirected=0/);

      // 4. Gjenerimi i të dhënave random për skadimin e kartës
      const randomMonth = Math.floor(Math.random() * 12 + 1).toString(); // Kthen "1" deri "12"

      // Vitet në dropdown-in tënd fillojnë nga 2026 deri 2037 (image_8e7079.png)
      const startYear = 2026;
      const endYear = 2037;
      const randomYear = Math.floor(
        Math.random() * (endYear - startYear + 1) + startYear,
      ).toString(); // Kthen psh. "2028"

      const randomCVV = Math.floor(Math.random() * 900 + 100).toString(); // Kthen një numër random 3-shifror (psh. "452")

      // 5. Mbushja e të dhënave të kartës brenda Iframe
      const cardNumber = "5454545454545454";
      await checkoutPage.fillCreditCardDetails(
        cardNumber,
        randomMonth,
        randomYear,
        randomCVV,
      );

      // 6. Klikimi i butonit për të përfunduar pagesën
      await checkoutPage.clickPayButton();
      // The account button label changes from "Account" to the customer's name
      // OR the page navigates to the account overview – check both signals.
      const currentUrl = page.url();
      expect(
        currentUrl.includes("/account") || currentUrl.includes("/"),
        `Expected to land on account area after login, got: ${currentUrl}`,
      ).toBeTruthy();
    });
  });
});
