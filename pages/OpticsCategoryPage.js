// pages/OpticsCategoryPage.js
class OpticsCategoryPage {
  constructor(page) {
    this.page = page;

    this.leupoldProduct = page.locator("a.product-name.stretched-link", {
      hasText:
        'Leupold VX-Freedom Rifle Scope 3-9x40 1" SFP Tri-MOA Non Illum. Black',
    });

    // Wishlist button në faqen e produktit (zemra në krye të imazhit)
    this.wishlistBtn = page.locator('button[title="Add to wishlist"]').first();

    // Modal row
    this.testingSharedWishlistRow = page
      .locator("#multiple-wishlist-modal-window")
      .locator("div.wishlist-modal-row", {
        hasText: "Testing Shared Wishlist",
      });

    // Targeto row-in që ka "+" (jo atë që ka checkmark)
    this.addToSpecificWishlistBtn = page
      .locator("#multiple-wishlist-modal-window")
      .locator("div.wishlist-modal-row")
      .filter({ hasText: "Testing Shared Wishlist" })
      .locator("span.wishlist-add-circle-btn")
      .last(); // "+" është në row-in e dytë
  }

  async clickLeupoldProduct() {
    await this.leupoldProduct.waitFor({ state: "visible" });
    await this.leupoldProduct.click();
    // Prit që faqja e produktit të ngarkohet plotësisht
    await this.page.waitForLoadState("networkidle");
  }

  async addToWishlist() {
    await this.wishlistBtn.waitFor({ state: "visible" });
    await this.wishlistBtn.click();
    // Prit që modal-i të ngarkojë wishlist-at nga serveri
    await this.page.waitForLoadState("networkidle");
  }

  async selectTestingSharedWishlist() {
    // Kliko direkt butonin "+" të row-it të dytë "Testing Shared Wishlist"
    await this.addToSpecificWishlistBtn.waitFor({
      state: "visible",
      timeout: 15000,
    });
    await this.addToSpecificWishlistBtn.click();
  }
}

module.exports = { OpticsCategoryPage };
