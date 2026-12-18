import{test, expect} from '../fixtures/base';
import { LoginPage } from '../pages/LoginPage';
import {users} from '../test-data/users';

test('standard user can login successfully', async ({ page , loginPage }) => {
    
    await loginPage.login(users.standard.username, users.standard.password);
    await expect(page).toHaveURL('/inventory.html');
}

);

test('locked out user sees an error message', async ({ page , loginPage }) => {
   
    await loginPage.login(users.lockedOut.username, users.lockedOut.password);
   await expect(loginPage.errorMessage).toContainText('Sorry, this user has been locked out.');

});
