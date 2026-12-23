import {test as base} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
    
type MyFixtures = {
    loginPage: LoginPage;
    inventoryPage: InventoryPage;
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
});

export { expect } from '@playwright/test';