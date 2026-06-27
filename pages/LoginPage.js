// pages/LoginPage.js
const { expect } = require("@playwright/test");

class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Email field (from image 3)
    this.emailInput = page.locator('input#loginLinkMail[type="email"]');

    // "Continue with password" button (from image 4)
    this.continueWithPasswordBtn = page.locator(
      'button[data-login-toggle-password-button="true"]',
    );

    // Password field (from image 5)
    this.passwordInput = page.locator('input#loginPassword[type="password"]');

    // "Log in" submit button
    this.submitBtn = page.locator('button[type="submit"]', {
      hasText: "Log in",
    });
  }

  /** Wait until the login page is ready */
  async waitForPage() {
    await this.page.waitForURL("**/account/login**");
    await this.emailInput.waitFor({ state: "visible" });
  }

  /** Fill in the email address */
  async enterEmail(email) {
    await this.emailInput.fill(email);
  }

  /** Click "Continue with password" to reveal the password field */
  async clickContinueWithPassword() {
    await this.continueWithPasswordBtn.waitFor({ state: "visible" });
    await this.continueWithPasswordBtn.click();
  }

  /** Fill in the password */
  async enterPassword(password) {
    await this.passwordInput.waitFor({ state: "visible" });
    await this.passwordInput.fill(password);
  }

  /** Submit the login form */
  async submitLogin() {
    await this.submitBtn.waitFor({ state: "visible" });
    await this.submitBtn.click();
  }

  /**
   * Full login flow helper:
   * enter email → continue → enter password → submit
   */
  async login(email, password) {
    await this.enterEmail(email);
    await this.clickContinueWithPassword();
    await this.enterPassword(password);
    await this.submitLogin();
  }
}

module.exports = { LoginPage };
