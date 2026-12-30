import { expect, type Page } from "@playwright/test";

const selector = {
    miCuenta: '//a[@id="user-icon-wrap"]',
    cerrarSesion: '//div[@id="header-account-menu"]/div/a',
    documento: '//*[@id="cedula_input"]',
};

export class LogOutPage {
    constructor(private readonly page: Page) {}

    async navigate() {
        await this.page.locator(selector.miCuenta).first().hover();
        await expect(this.page.locator(selector.cerrarSesion)).toBeVisible();
    }

    async logout() {
        await this.page.locator(selector.cerrarSesion).click();
    }

    async expectLoggedOut() {
        await expect(this.page.locator(selector.cerrarSesion)).toBeHidden();
        await this.page.locator(selector.miCuenta).first().click();
        await expect(this.page.locator(selector.documento)).toBeVisible();
    }
}
