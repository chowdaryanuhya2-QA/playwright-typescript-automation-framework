import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
  private readonly inventoryList = this.page.locator('.inventory_list');
  private readonly inventoryItems = this.page.locator('.inventory_item');
  private readonly cartBadge = this.page.locator('.shopping_cart_badge');
  private readonly cartLink = this.page.locator('.shopping_cart_link');
  private readonly sortDropdown = this.page.locator('[data-test="product-sort-container"]');

  itemAddToCartButton(itemName: string) {
    return this.page
      .locator('.inventory_item')
      .filter({ hasText: itemName })
      .locator('button');
  }

  itemPrice(itemName: string) {
    return this.page
      .locator('.inventory_item')
      .filter({ hasText: itemName })
      .locator('.inventory_item_price');
  }

  async isLoaded(): Promise<boolean> {
    return this.inventoryList.isVisible();
  }

  async itemCount(): Promise<number> {
    return this.inventoryItems.count();
  }

  async addItemToCart(itemName: string): Promise<void> {
    await this.click(this.itemAddToCartButton(itemName));
  }

  async cartItemCount(): Promise<number> {
    if (!(await this.cartBadge.isVisible())) return 0;
    return Number(await this.textOf(this.cartBadge));
  }

  async goToCart(): Promise<void> {
    await this.click(this.cartLink);
  }

  async sortBy(option: 'az' | 'za' | 'lohi' | 'hilo'): Promise<void> {
    await this.sortDropdown.selectOption(option);
  }

  async getDisplayedPrices(): Promise<number[]> {
    const priceLocators = this.page.locator('.inventory_item_price');
    const texts = await priceLocators.allTextContents();
    return texts.map((t) => Number(t.replace('$', '')));
  }
}
