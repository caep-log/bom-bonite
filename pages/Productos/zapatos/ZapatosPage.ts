import { expect, type Page } from "@playwright/test";

export class ZapatosPage {
    constructor(private readonly page: Page) {}

    async navigate() {
        await this.page.goto("/");
        await this.page.getByRole("link", { name: "Zapatos", exact: true }).click();
        await expect(this.page).toHaveURL(/\/zapatos-mujer\/$/);
    }

    async abrirPrimerProducto() {
        const listado = this.page.locator("xpath=/html/body/div[2]/div[2]/div[2]/div[2]");
        await expect(listado).toBeVisible();
        await listado.locator(".grid > .group").locator('a[href*="/producto/"]').first().click();
    }

    async expectProductoVisible() {
        await expect(this.page).toHaveURL(/\/producto\/[^/?#]+\/?(?:[?#]|$)/);
        await expect(this.page.getByRole("heading", { level: 1 })).toBeVisible();
    }
}
