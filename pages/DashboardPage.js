class DashboardPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    this.Wishlists = page.getByRole("link", { name: "Wishlists", exact: true });
    this.ShopAllLink = page.getByRole("link", {
      name: "Shop All",
      exact: true,
    });
  }

  async openShopAllLink() {
    await this.ShopAllLink.waitFor({ state: "visible" });
    await this.ShopAllLink.click();
  }
  async openWishlists() {
    await this.Wishlists.waitFor({ state: "visible" });
    await this.Wishlists.click();
  }
}

module.exports = { DashboardPage };
