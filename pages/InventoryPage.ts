import { Page, Locator } from "@playwright/test";

export class InventoryPage {
    readonly page: Page;
    readonly cartLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartLink = page.getByTestId('shopping-cart-link');
    }
}
