import { test } from "@playwright/test";
import { SignUpPage } from "../pages/Registro/sign-up/SignUpPage";

test("Crear una cuenta con documento y correo", async ({ page }) => {
    const documento = process.env.SIGNUP_DOCUMENT?.trim();
    const nombre = process.env.SIGNUP_FIRST_NAME?.trim();
    const apellido = process.env.SIGNUP_LAST_NAME?.trim();
    const correo = process.env.SIGNUP_EMAIL?.trim();
    const password = process.env.SIGNUP_PASSWORD;

    if (!documento || !nombre || !apellido || !correo || !password) {
        throw new Error("Completá las variables SIGNUP_* de .env con los datos de una cuenta nueva.");
    }

    const signUpPage = new SignUpPage(page);
    await signUpPage.navigate();
    await signUpPage.register({ documento, nombre, apellido, correo, password });
    await signUpPage.expectRegistered(nombre);
});
