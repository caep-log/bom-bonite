import { expect, type Page } from "@playwright/test";

const selector = {
    miCuentaNav: '//a[@id="user-icon-wrap"]',
    numeroDocumentoInput: '//*[@id="cedula_input"]',
    continuar: '//button[@id="send-otp"]',
    otpLabel: '//*[@id="otp-step"]/label',
    cambiarCanal: '//button[@id="change-canal"]',
    submit: 'xpath=.//button[@type="submit"]',
    saludo: "xpath=/html/body/div[2]/div/div/div/div[1]/div[1]/h3",
};

export class LoginPage {
    constructor(private readonly page: Page) {}

    async navigate() {
        await this.page.goto("/");
        await this.page.locator(selector.miCuentaNav).first().click();
        await this.page.waitForURL(/\/mi-cuenta\/?(?:[?#]|$)/, { waitUntil: "load" });
    }

    async login(documento: string, password: string) {
        const documentoInput = this.page.locator(selector.numeroDocumentoInput);
        const continuar = this.page.locator(selector.continuar);

        await documentoInput.fill(documento);
        await expect(continuar).toBeEnabled();
        await expect(documentoInput).toHaveValue(documento);
        await continuar.click();
        await this.page.locator(selector.otpLabel).waitFor({ state: "visible", timeout: 30_000 });
        await this.page.locator(selector.cambiarCanal).click();

        const passwordInput = this.page.locator('input[type="password"]:visible');
        const usarPassword = this.page.getByRole("button", { name: "Usar mi contraseña", exact: true });
        await expect(passwordInput.or(usarPassword).filter({ visible: true }).first()).toBeVisible();
        if (!(await passwordInput.isVisible())) await usarPassword.click();

        await passwordInput.fill(password);
        const form = passwordInput.locator("xpath=ancestor::form[1]");
        await form.locator(selector.submit).filter({ visible: true }).click();
    }

    async expectLoggedIn(nombre: string) {
        await this.page.waitForURL(/\/mi-cuenta\/orders\/?(?:[?#]|$)/, { waitUntil: "domcontentloaded" });
        const saludo = this.page.locator(selector.saludo).filter({ hasText: /^(?:hola|hi)\b/i });
        await expect(saludo.filter({ hasText: nombre })).toBeVisible({ timeout: 15_000 });
    }
}
