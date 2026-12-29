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
