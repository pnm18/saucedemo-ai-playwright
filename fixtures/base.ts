import {test as base} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
    
type MyFixtures = {
    loginPage: LoginPage;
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
});

export { expect } from '@playwright/test';