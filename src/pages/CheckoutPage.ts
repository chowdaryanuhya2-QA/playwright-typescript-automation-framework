import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
  private readonly firstNameInput = this.page.locator('[data-test="firstName"]');
  private readonly lastNameInput = this.page.locator('[data-test="lastName"]');
  private readonly postalCodeInput = this.page.locator('[data-test="postalCode"]');
  private readonly continueButton = this.page.locator('[data-test="continue"]');
  private readonly finishButton = this.page.locator('[data-test="finish"]');
  private readonly summaryTotal = this.page.locator('.summary_total_label');
  private readonly completeHeader = this.page.locator('.complete-header');
  private readonly errorMessage = this.page.locator('[data-test="error"]');

  async fillCustomerInfo(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.fill(this.firstNameInput, firstName);
    await this.fill(this.lastNameInput, lastName);
    await this.fill(this.postalCodeInput, postalCode);
  }

  async continueToOverview(): Promise<void> {
    await this.click(this.continueButton);
  }

  async finishOrder(): Promise<void> {
    await this.click(this.finishButton);
  }

  async getTotal(): Promise<string> {
    return this.textOf(this.summaryTotal);
  }

  async getConfirmationMessage(): Promise<string> {
    await this.waitForVisible(this.completeHeader);
    return this.textOf(this.completeHeader);
  }

  async getValidationError(): Promise<string> {
    await this.waitForVisible(this.errorMessage);
    return this.textOf(this.errorMessage);
  }
}
