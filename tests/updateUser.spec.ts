import { test } from "@playwright/test";
import { DatosPage } from "../pages/Configuracion/datos/DatosPage";
import { LoginPage } from "../pages/Registro/login/LogInPage";

test("Actualizar el género y el teléfono de la cuenta", async ({ page }) => {
    const documento = process.env.LOGIN_DOCUMENT?.trim();
    const password = process.env.LOGIN_PASSWORD;
    const nombre = process.env.SIGNUP_FIRST_NAME?.trim();

    if (!documento || !password || !nombre) {
        throw new Error("Completá LOGIN_DOCUMENT, LOGIN_PASSWORD y SIGNUP_FIRST_NAME en .env.");
    }

    const loginPage = new LoginPage(page);
    const datosPage = new DatosPage(page);

    await loginPage.navigate();
    await loginPage.login(documento, password);
    await loginPage.expectLoggedIn(nombre);

    await datosPage.navigate();
    await datosPage.actualizarDatos("Femenino", "1234567890");
    await datosPage.expectDatosActualizados();
});
