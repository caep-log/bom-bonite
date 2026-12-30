import { expect, type Page } from "@playwright/test";

const selector = {
    miCuentaNav: '//a[@id="user-icon-wrap"]',
    numeroDocumentoInput: '//*[@id="cedula_input"]',
    continuar: '//button[@id="send-otp"]',
    otpLabel: '//*[@id="otp-step"]/label',
    cambiarCanal: '//button[@id="change-canal"]',
    submit: 'xpath=.//button[@type="submit"]',
};

export class LoginPage {
    constructor(private readonly page: Page) {}

    async navigate() {
        await this.page.goto("/");
        await this.page.locator(selector.miCuentaNav).first().click();
    }

    async login(documento: string, password: string) {
        await this.page.locator(selector.numeroDocumentoInput).fill(documento);
        await this.page.locator(selector.continuar).click();
        this.page.pause();
        await expect(this.page.locator(selector.otpLabel)).toBeVisible();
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
        const saludo = this.page.getByRole("heading", { name: /^(?:hola|hi)\b/i });
        await expect(saludo.filter({ hasText: nombre })).toBeVisible();
    }
}
