// pages/AccountMenuPage.js
const { expect } = require("@playwright/test");

class AccountMenuPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Off-canvas / dropdown that appears after clicking Account (from image 2)
    // Filter to the one that becomes visible after clicking Account btn
    this.accountMenu = page
      .locator("div.account-menu")
      .filter({ visible: true })
      .first();
    this.loginButton = page.locator(
      'a.account-menu-login-button[href="/account/login"]',
    );
    this.registerSection = page.locator("div.account-menu-register");
  }

  /** Wait for the account dropdown to become visible */
  async waitForMenu() {
    await this.accountMenu.waitFor({ state: "visible" });
  }

  /** Click the "Log in" link inside the account dropdown */
  async clickLogin() {
    await this.loginButton.waitFor({ state: "visible" });
    await this.loginButton.click();
  }
}

module.exports = { AccountMenuPage };
