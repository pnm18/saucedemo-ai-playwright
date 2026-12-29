import { test, expect } from '../fixtures/base';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';
import { users } from '../test-data/users';

test('standard user sees the shopping cart link after login', async ({ page, loginPage, inventoryPage }) => {
    await loginPage.login(users.standard.username, users.standard.password);
    await expect(page).toHaveURL('/inventory.html');
    await expect(inventoryPage.cartLink).toBeVisible();
});

test('standard user adds a product to the cart', async({page, loginPage, inventoryPage}) => {
await loginPage.login(users.standard.username , users.standard.password);
await inventoryPage.addtocart.click();
await expect (inventoryPage.cart1item).toBeVisible();

});

test('product added to the cart is shown on the cart page', async ({ page, loginPage, inventoryPage, cartPage }) => {
    await loginPage.login(users.standard.username, users.standard.password);
    const productName = await inventoryPage.firstProductName.innerText();
    await inventoryPage.addtocart.click();
    await inventoryPage.cart1item.click();

    await expect(page).toHaveURL('/cart.html');
    // The URL changes before the cart renders, so wait for cart-only content first.
    await expect(cartPage.checkoutButton).toBeVisible();
    await expect(cartPage.product(productName)).toBeVisible();
    await expect(cartPage.product(productName)).toHaveText(productName);
});
