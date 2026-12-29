import { Page, Locator } from "@playwright/test";

export class CartPage {
    readonly page: Page;
    readonly checkoutButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
    }

    product(name: string): Locator {
        return this.page.getByRole('button', { name: `View details for ${name}`, exact: true });
    }
}
