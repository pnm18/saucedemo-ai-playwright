import {test, expect} from '../fixtures/base';
import {users} from '../test-data/users';

test ('each product shows its own image', async ({ page , loginPage }) => {
    test.fail(true, 'Known app bug: problem_user shows the same image for all products');
    await loginPage.login(users.problem.username, users.problem.password);

    const sources = await page
        .locator('.inventory_item_img img')
        .evaluateAll((images) => images.map((img) => img.getAttribute('src')));

        expect(sources.length).toBeGreaterThan(0);
        expect(new Set(sources).size).toBe(sources.length);

});

