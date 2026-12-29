import {test as base} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
    
type MyFixtures = {
    loginPage: LoginPage;
    inventoryPage: InventoryPage;
    cartPage: CartPage;
};

export const test = base.extend<MyFixtures>({
loginPage: async ({ page }, use) => {

    //set up
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await use(loginPage);
    

// teardown
console.log('test finished, cleaning up');
},
inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
},
cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
},
});

export { expect } from '@playwright/test';