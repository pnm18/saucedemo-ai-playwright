import { test, expect } from '../fixtures/base';
import { users } from '../test-data/users';

test('standard user sees the shopping cart link after login', async ({ page, loginPage, inventoryPage }) => {
    await loginPage.login(users.standard.username, users.standard.password);
    await expect(page).toHaveURL('/inventory.html');
    await expect(inventoryPage.cartLink).toBeVisible();
});
