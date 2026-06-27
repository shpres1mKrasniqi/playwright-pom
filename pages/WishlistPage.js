// pages/WishlistPage.js
class WishlistPage {
  constructor(page) {
    this.page = page;

    // "Create new wishlist" button
    this.createNewWishlistBtn = page.locator("button.wishlist-create-btn");

    // Targeto inputin brenda formës së dukshme
    this.wishlistNameInput = page
      .locator("form.form--create-wishlist")
      .filter({ visible: true })
      .locator('input[name="listName"]');

    this.publicCheckbox = page
      .locator("form.form--create-wishlist")
      .filter({ visible: true })
      .locator('input[name="visibility"]');

    this.addWishlistBtn = page
      .locator("form.form--create-wishlist")
      .filter({ visible: true })
      .locator('button[type="submit"]');
  }

  async clickCreateNewWishlist() {
    await this.createNewWishlistBtn.waitFor({ state: "visible" });
    await this.createNewWishlistBtn.click();
    await this.page.waitForTimeout(800);
  }

  async fillWishlistName(name) {
    await this.wishlistNameInput.waitFor({ state: "visible" });
    await this.wishlistNameInput.fill(name);
  }

  async makePublic() {
    await this.publicCheckbox.waitFor({ state: "visible" });
    if (!(await this.publicCheckbox.isChecked())) {
      await this.publicCheckbox.click();
    }
  }

  async submitWishlist() {
    await this.addWishlistBtn.waitFor({ state: "visible" });
    await this.addWishlistBtn.click();
  }
}

module.exports = { WishlistPage };
