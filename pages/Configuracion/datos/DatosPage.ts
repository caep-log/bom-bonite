import { expect, type Page } from "@playwright/test";

const selector = {
    miCuenta: '//a[@id="user-icon-wrap"]',
    misDatos: '//div[@id="header-account-menu"]/ul/li[2]/a',
    titulo: '//form[@id="profile-update-form"]/div[1]/div[1]/h3',
    editar: '//form[@id="profile-update-form"]/div[1]/div[2]/button[1]',
    genero: '//form[@id="profile-update-form"]/div[2]/div[3]/div[1]/select',
    telefono: '//form[@id="profile-update-form"]/div[2]/div[3]/div[2]/input',
    guardar: '//form[@id="profile-update-form"]/div[1]/div[2]/button[2]',
    mensaje: '//div[@id="profile-message"]/div/span[2]',
};

export class DatosPage {
    constructor(private readonly page: Page) {}

    async navigate() {
        await this.page.locator(selector.miCuenta).first().hover();
        await this.page.locator(selector.misDatos).click();
        await expect(this.page.locator(selector.titulo)).toBeVisible();
    }

    async actualizarDatos(genero: string, telefono: string) {
        await this.page.locator(selector.editar).click();
        await this.page.locator(selector.genero).selectOption({ label: genero });
        await this.page.locator(selector.telefono).fill(telefono);
        await this.page.locator(selector.guardar).click();
    }

    async expectDatosActualizados() {
        const mensaje = this.page.locator(selector.mensaje);
        await expect(mensaje).toBeVisible();
        await expect(mensaje).toHaveText("Datos personales actualizados correctamente");
    }
}
