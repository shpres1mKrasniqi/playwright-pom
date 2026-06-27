class ShopAllPage {
  constructor(page) {
    this.page = page;

    // Targeto direkt linkun në main navigation me klasë specifike
    this.OpticsLink = page.locator("a.nav-link.main-navigation-link", {
      hasText: "Optics",
    });
  }

  async openOptics() {
    await this.OpticsLink.waitFor({ state: "visible" });
    await this.OpticsLink.click();
  }
}

module.exports = { ShopAllPage };
