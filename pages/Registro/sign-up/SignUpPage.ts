import { expect, type Page } from "@playwright/test";

const selector = {
    miCuentaNav: '//a[@id="user-icon-wrap"]',
    registerLink: '//span[@id="show_register"]',
    documento: '//input[@id="reg_username"]',
    nombre: '//input[@id="first_name"]',
    apellido: '//input[@id="last_name"]',
    correo: '//input[@id="reg_email"]',
    password: '//input[@id="reg_password"]',
    confirmarPassword: '//input[@id="reg_password2"]',
    privacidad: '//p[@id="privacy_policy_reg_field"]//input[@type="checkbox"]',
    submit: '//button[@name="register"]',
};

type Registro = {
    documento: string;
    nombre: string;
    apellido: string;
    correo: string;
    password: string;
};

export class SignUpPage {
    constructor(private readonly page: Page) {}

    async navigate() {
        await this.page.goto("/");
        await this.page.locator(selector.miCuentaNav).first().click();
        await this.page.locator(selector.registerLink).click();
        await expect(this.page.getByRole("heading", { name: "Crea tu cuenta" })).toBeVisible();
    }

    async register({ documento, nombre, apellido, correo, password }: Registro) {
        await this.page.locator(selector.documento).fill(documento);
        await this.page.locator(selector.nombre).fill(nombre);
        await this.page.locator(selector.apellido).fill(apellido);
        await this.page.locator(selector.correo).fill(correo);
        await this.page.locator(selector.password).fill(password);
        await this.page.locator(selector.confirmarPassword).fill(password);
        await this.page.locator(selector.privacidad).check();
        await this.page.locator(selector.submit).click();
    }

    async expectRegistered(nombre: string) {
        const saludo = this.page.getByRole("heading", { name: /^Hola,/i });
        await expect(saludo.filter({ hasText: nombre })).toBeVisible();
    }
}
