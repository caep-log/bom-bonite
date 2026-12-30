import { expect, type Page } from "@playwright/test";

const selector = {
    opciones: 'xpath=//*[starts-with(@id, "product-")]/div/div/div[2]/div/form/div[1]/div/div/div[2]/div',
    tituloBolsa: '//aside[@id="bb-bolsa"]/div[1]/h2',
    importeProducto: '//aside[@id="bb-bolsa"]/div[2]/ul/li[1]/div[2]/div[1]/span/bdi',
    subtotal: '//aside[@id="bb-bolsa"]/div[2]/div/div/span[2]/span/bdi',
    finalizarCompra: '//aside[@id="bb-bolsa"]/div[2]/div/a',
    tituloCheckout: 'xpath=/html/body/div[2]/div/h1',
    privacidad: '//p[@id="privacy_policy_reg_field"]',
    informacionComercio: '//div[@id="app"]/div[1]/div[2]/div/div/div/div/button[1]/span',
    comercio: '//div[@id="app"]/div[1]/div[2]/div/div/div/div/div[3]',
    pagoA: '//div[@id="app"]/div[1]/div[2]/div/div/div/div/div[2]',
};

function importeEnCentavos(texto: string): number {
    const monto = texto.replace(/[^\d.,]/g, "");
    const decimales = monto.match(/[.,](\d{1,2})$/);
    const entero = (decimales ? monto.slice(0, decimales.index) : monto).replace(/[.,]/g, "");

    return Number(entero) * 100 + Number(decimales?.[1].padEnd(2, "0") ?? 0);
}

export class CarritoPage {
    constructor(private readonly page: Page) {}

    async agregarProducto() {
        const opcion = this.page.locator(selector.opciones)
            .locator('button:not(.opacity-50):not([disabled]):not([aria-disabled="true"]):visible')
            .first();

        await opcion.click();
        await opcion.locator("xpath=ancestor::form[1]").locator('button[type="submit"]:visible').click();
    }

    async expectBolsa() {
        const titulo = this.page.locator(selector.tituloBolsa);
        const producto = this.page.locator(selector.importeProducto);
        const subtotal = this.page.locator(selector.subtotal);

        await expect(titulo).toBeVisible();
        await expect(titulo).toHaveText("Tu bolsa");
        await expect(producto).toHaveText(/\d/);
        await expect(subtotal).toHaveText(/\d/);

        const importe = importeEnCentavos(await producto.innerText());
        expect(importe).toBeGreaterThan(0);
        expect(importeEnCentavos(await subtotal.innerText())).toBe(importe);
    }

    async finalizarCompra() {
        await this.page.locator(selector.finalizarCompra).click();

        const titulo = this.page.locator(selector.tituloCheckout);
        await expect(titulo).toBeVisible();
        await expect(titulo).toHaveText("Finalizar compra");

        const privacidad = this.page.locator(selector.privacidad);
        await privacidad.click();
        await privacidad.locator("xpath=ancestor::form[1]").locator('button[type="submit"]:visible').click();
    }

    async expectWompi() {
        await expect(this.page).toHaveURL("https://checkout.wompi.co/method");
        await expect(this.page.locator(selector.informacionComercio).filter({ hasText: "Información del comercio" })).toBeVisible();
        await expect(this.page.locator(selector.comercio).filter({ hasText: "BON-BONITE" })).toBeVisible();
        await expect(this.page.locator(selector.pagoA).filter({ hasText: "Pago a" })).toBeVisible();
    }
}
