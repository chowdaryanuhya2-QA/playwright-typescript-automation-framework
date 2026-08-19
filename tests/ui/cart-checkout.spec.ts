import { test, expect } from '@fixtures/pageFixtures';
import { checkoutInfo } from '@data/users';

test.describe('Cart and checkout', () => {
  test('adding an item updates the cart badge', async ({ authenticatedPage }) => {
    await authenticatedPage.addItemToCart('Sauce Labs Backpack');

    expect(await authenticatedPage.cartItemCount()).toBe(1);
  });

  test('removing an item from the cart clears it', async ({ authenticatedPage, cartPage }) => {
    await authenticatedPage.addItemToCart('Sauce Labs Backpack');
    await authenticatedPage.addItemToCart('Sauce Labs Bike Light');
    await authenticatedPage.goToCart();

    expect(await cartPage.itemNames()).toHaveLength(2);

    await cartPage.removeItem('Sauce Labs Backpack');

    expect(await cartPage.itemNames()).toEqual(['Sauce Labs Bike Light']);
  });

  test('products can be sorted low to high by price', async ({ authenticatedPage }) => {
    await authenticatedPage.sortBy('lohi');

    const prices = await authenticatedPage.getDisplayedPrices();
    const sorted = [...prices].sort((a, b) => a - b);

    expect(prices).toEqual(sorted);
  });

  test('completes checkout end to end for a single item', async ({
    authenticatedPage,
    cartPage,
    checkoutPage,
  }) => {
    await authenticatedPage.addItemToCart('Sauce Labs Backpack');
    await authenticatedPage.goToCart();
    await cartPage.checkout();

    await checkoutPage.fillCustomerInfo(
      checkoutInfo.valid.firstName,
      checkoutInfo.valid.lastName,
      checkoutInfo.valid.postalCode,
    );
    await checkoutPage.continueToOverview();

    expect(await checkoutPage.getTotal()).toMatch(/Total: \$\d+\.\d{2}/);

    await checkoutPage.finishOrder();

    expect(await checkoutPage.getConfirmationMessage()).toBe('Thank you for your order!');
  });

  test('checkout requires postal code', async ({ authenticatedPage, cartPage, checkoutPage }) => {
    await authenticatedPage.addItemToCart('Sauce Labs Backpack');
    await authenticatedPage.goToCart();
    await cartPage.checkout();

    await checkoutPage.fillCustomerInfo('Anuhya', 'T', '');
    await checkoutPage.continueToOverview();

    expect(await checkoutPage.getValidationError()).toContain('Postal Code is required');
  });
});
