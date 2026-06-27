import { expect } from "@playwright/test";

export class CreateCustomerPage {
  constructor(page) {
    this.page = page;

    // selectors
    this.guestCheckbox = page.locator("#personalGuest");

    this.firstName = page.locator("#billingAddress-personalFirstName");
    this.lastName = page.locator("#billingAddress-personalLastName");
    this.email = page.locator("#personalMail");
    this.password = page.locator("#personalPassword");
    this.confirmPassword = page.locator("#personalPasswordConfirmation");

    this.street = page.locator("#billingAddress-AddressStreet");

    this.phone = page.locator("#billingAddressAddressPhoneNumber");

    this.acceptTerms = page.locator("#acceptedDataProtection");

    this.continueBtn = page.locator(".register-submit button.btn-primary");
  }

  async selectGuestAccount() {
    await this.guestCheckbox.check();
  }

  async fillPersonalDetails(firstName, lastName, email, password) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.email.fill(email);

    await expect(this.password).toBeEnabled();
    await this.password.fill(password);

    await expect(this.confirmPassword).toBeEnabled();
    await this.confirmPassword.fill(password);
  }

  async fillUSAddress(street) {
    await this.street.fill(street);

    // autocomplete wait + select
    const suggestion = this.page.locator(".smarty-autocomplete__item").first();
    await expect(suggestion).toBeVisible({ timeout: 8000 });
    await suggestion.click();
  }

  async fillRandomUSAPhone() {
    const randomLine = Math.floor(1000 + Math.random() * 9000);
    const phone = `555013${randomLine}`;
    await this.phone.fill(phone);
  }

  async acceptDataProtection() {
    await this.acceptTerms.check();
  }

  async clickContinue() {
    await this.continueBtn.click();
  }
}
