class SharedWishlistPage {
  constructor(page) {
    this.page = page;

    // Butoni Close i modal-it
    this.closeModalBtn = page
      .locator(
        'dialog[open] button[aria-label="Close"], dialog button:has-text("Close")',
      )
      .first();

    // Linku i wishlist-it
    this.testingSharedWishlistLink = page
      .getByRole("row")
      .filter({ hasText: "Testing Shared Wishlist" })
      .getByRole("link")
      .first();

    this.publicToggle = page.locator(
      'input[role="switch"][id*="wishlist-share-public-toggle"]',
    );
    this.shareUrlInput = page.locator("input.wishlist-share-link");
    this.copyBtn = page.locator("button.wishlist-share-copy-btn");

    this.addToCartBtn = page.getByRole("button", { name: /add to cart/i });

    this.checkoutBtn = page.getByRole("link", {
      name: /go to checkout/i,
    });

    this.cartSidebar = page.locator(".offcanvas-cart");
  }

  // Mbyll modal-in nëse është i hapur
  async closeModalIfOpen() {
    const dialog = this.page.locator("dialog[open]");
    if (await dialog.isVisible()) {
      await this.page.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden", timeout: 5000 });
    }
  }

  async openTestingSharedWishlist() {
    await this.closeModalIfOpen();

    // Navigo vetëm nëse nuk jemi tashmë te /wishlist
    if (!this.page.url().includes("/wishlist")) {
      await this.page.goto("/wishlist", { waitUntil: "domcontentloaded" });
    }

    // Kliko linkun "Testing Shared Wishlist" direkt — është visible në tabelë
    await this.testingSharedWishlistLink.waitFor({ state: "visible" });
    await this.testingSharedWishlistLink.click();
    await this.page.waitForLoadState("domcontentloaded");
  }
  async togglePublicTwice() {
    await this.publicToggle.waitFor({ state: "visible" });
    await this.publicToggle.click(); // OFF
    await this.page.waitForTimeout(800);
    await this.publicToggle.click(); // ON
    await this.page.waitForTimeout(800);
  }

  async getShareUrl() {
    await this.shareUrlInput.waitFor({ state: "visible" });
    return await this.shareUrlInput.inputValue();
  }

  async copyShareUrl() {
    await this.copyBtn.waitFor({ state: "visible" });
    await this.copyBtn.click();
  }

  async clearCookies() {
    await this.page.context().clearCookies();
  }

  async navigateToSharedWishlistAsGuest(url) {
    await this.page.goto(url);
    await this.page.waitForLoadState("networkidle");
  }

  async addProductToCartAndCheckout() {
    // 1. Kliko Add to cart
    await this.addToCartBtn.waitFor({ state: "visible" });
    await this.addToCartBtn.click();

    // 2. PRIT sidebar-in (KJO ËSHTË KRITIKE)
    await this.checkoutBtn.waitFor({ state: "visible", timeout: 10000 });

    // ose më robust:
    // await this.cartSidebar.waitFor({ state: 'visible' });

    // 3. Kliko checkout
    await this.checkoutBtn.click();

    // 4. Verify navigation
    await this.page.waitForURL(/checkout/i);
  }
}

module.exports = { SharedWishlistPage };
