import { CarritoPage } from "../pages/Productos/carrito/CarritoPage";
import { test } from "@playwright/test";
import { ZapatosPage } from "../pages/Productos/zapatos/ZapatosPage";
import { LoginPage } from "../pages/Registro/login/LogInPage";

test("checkout", async ({ page }) => {
    const documento = process.env.LOGIN_DOCUMENT?.trim();
    const password = process.env.LOGIN_PASSWORD;
    const nombre = process.env.SIGNUP_FIRST_NAME?.trim();

    if (!documento || !password || !nombre) {
        throw new Error("Completá LOGIN_DOCUMENT, LOGIN_PASSWORD y SIGNUP_FIRST_NAME en .env.");
    }

    const loginPage = new LoginPage(page);
    const zapatosPage = new ZapatosPage(page);
    const carritoPage = new CarritoPage(page);

    await loginPage.navigate();
    await loginPage.login(documento, password);
    await loginPage.expectLoggedIn(nombre);

    await zapatosPage.navigate();
    await zapatosPage.abrirPrimerProducto();
    await zapatosPage.expectProductoVisible();

    await carritoPage.agregarProducto();
    await carritoPage.expectBolsa();
    await carritoPage.finalizarCompra();
    await carritoPage.expectWompi();
});
