import { test } from "@playwright/test";
import { LogOutPage } from "../pages/Configuracion/log-out/LogOutPage";
import { LoginPage } from "../pages/Registro/login/LogInPage";

test("Cerrar sesión desde el menú de la cuenta", async ({ page }) => {
    const documento = process.env.LOGIN_DOCUMENT?.trim();
    const password = process.env.LOGIN_PASSWORD;
    const nombre = process.env.SIGNUP_FIRST_NAME?.trim();

    if (!documento || !password || !nombre) {
        throw new Error("Completá LOGIN_DOCUMENT, LOGIN_PASSWORD y SIGNUP_FIRST_NAME en .env.");
    }

    const loginPage = new LoginPage(page);
    const logoutPage = new LogOutPage(page);

    await loginPage.navigate();
    await loginPage.login(documento, password);
    await loginPage.expectLoggedIn(nombre);

    await logoutPage.navigate();
    await logoutPage.logout();
    await logoutPage.expectLoggedOut();
});
