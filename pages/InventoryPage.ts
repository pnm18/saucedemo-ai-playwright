import { Page, Locator } from "@playwright/test";

export class InventoryPage {
    readonly page: Page;
    readonly cartLink: Locator;
    readonly addtocart: Locator;
    readonly cart1item: Locator;
    readonly firstProductName: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartLink = page.getByTestId('shopping-cart-link');
        this.addtocart = page.getByRole("button", {name : "Add to cart"}).first();
        this.cart1item = page.getByRole("button",{name : "Cart, 1 items"});
        // Image and title share the same accessible name; only the title has text.
        this.firstProductName = page.getByRole('button', { name: /^View details for/ }).filter({ hasText: /\S/ }).first();

        
    }
}
