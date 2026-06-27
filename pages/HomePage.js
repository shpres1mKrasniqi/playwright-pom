// HomePage.js
class HomePage {
  constructor(page) {
    this.page = page;
    this.accountMenuBtn = page.getByRole("button", { name: /account/i });
  }

  async goto() {
    await this.page.goto("/");
    await this.accountMenuBtn.waitFor();
  }

  async openAccountMenu() {
    await this.accountMenuBtn.click();

    // ky është KEY FIX
    await this.page.getByRole("link", { name: /log in/i }).waitFor();
  }
}

module.exports = { HomePage };
