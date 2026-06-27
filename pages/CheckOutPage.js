import { expect } from "@playwright/test";

export class CheckOutPage {
  constructor(page) {
    this.page = page;

    // FIX: Target the clickable 'note' container element directly
    this.shippingProtection = page.getByRole("note", {
      name: "Add shipping protection",
    });

    this.promoInput = page.locator("#addPromotionInput");
    this.addPromoBtn = page.locator("#addPromotion");
    this.tosCheckbox = page.locator("#tos");
    this.newsletterCheckbox = page.locator(
      '#newsletterRegisterForm input[type="checkbox"]',
    );

    // Shipping method locator
    this.shippingMethod = page.locator(
      "#shippingMethod0188bf0f720d72deb54e333160a8cc63",
    );

    // Payment method radio buton për Curbstone
    this.paymentMethod = page.locator(
      "#paymentMethod0199a9729e567067a9a154ddd16da2ed",
    );
  }

  // Kthen frame-in e Curbstone
  getPaymentFrame() {
    return this.page.frameLocator('iframe[src*="c3sbx.net"]');
  }

  async toggleShippingProtection() {
    // Playwright bën auto-wait për gjendjen e klikueshme (visible & enabled) automatikisht
    await this.shippingProtection.click();
  }

  async applyPromoCode(code = "E2F1V6X3") {
    await expect(this.promoInput).toBeVisible();
    await this.promoInput.fill(code);
    await this.addPromoBtn.click();
    // Mund të shtosh një pritje këtu nëse ka ndonjë loader pas aplikimit të promos
    await this.page.waitForLoadState("networkidle");
  }

  async selectPaymentMethod() {
    // Klikojmë radion për Curbstone Credit Card
    await this.paymentMethod.scrollIntoViewIfNeeded();
    await this.paymentMethod.check();
    await expect(this.paymentMethod).toBeChecked();

    // REMOVED: await this.page.waitForLoadState("networkidle");

    // FIX: Wait for the Curbstone payment iframe or its internal elements to be attached/visible instead
    const frame = this.getPaymentFrame();
    await frame
      .locator('textbox[name="Card Number"], input[name="card_number"]')
      .first()
      .waitFor({ state: "visible", timeout: 15000 });
  }

  async fillCreditCardDetails(cardNumber, expMonth, expYear, cvv) {
    const frame = this.getPaymentFrame();

    // Së pari presim që inputi i kartës brenda iframe të jetë i dukshëm
    const cardInput = frame.locator('input[name="card_number"]');
    await cardInput.waitFor({ state: "visible", timeout: 15000 });

    // Mbushim të dhënat e kartës
    await cardInput.fill(cardNumber);
    await frame.locator('select[name="card_exp_month"]').selectOption(expMonth);
    await frame.locator('select[name="card_exp_year"]').selectOption(expYear);
    await frame.locator('input[name="card_cvv"]').fill(cvv);
  }

  async clickPayButton() {
    const frame = this.getPaymentFrame();
    const payBtn = frame.locator("#plp-payment-button");

    await payBtn.waitFor({ state: "visible", timeout: 10000 });
    await payBtn.click();
  }
}
