import { Page, Locator } from "@playwright/test";

export class InventoryPage {
    readonly page: Page;
    readonly cartLink: Locator;
    readonly addtocart: Locator;
    readonly cart1item: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartLink = page.getByTestId('shopping-cart-link');
        this.addtocart = page.getByRole("button", {name : "Add to cart"}).first();
        this.cart1item = page.getByRole("button",{name : "Cart, 1 items"});

        
    }
}
