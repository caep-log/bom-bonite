import { test } from "@playwright/test";
import { LoginPage } from "../pages/Registro/login/LogInPage";

test("Iniciar sesión con documento y contraseña", async ({ page }) => {
    const documento = process.env.LOGIN_DOCUMENT?.trim();
    const password = process.env.LOGIN_PASSWORD;
    const nombre = process.env.SIGNUP_FIRST_NAME;

    if (!documento || !password) {
        throw new Error("Completá LOGIN_DOCUMENT y LOGIN_PASSWORD en .env.");
    }

    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(documento, password);
    await loginPage.expectLoggedIn(nombre);
});
