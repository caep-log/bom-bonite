import { defineConfig } from "@playwright/test";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { loadEnvFile } from "node:process";

const envFile = join(__dirname, ".env");
if (existsSync(envFile)) loadEnvFile(envFile);

export default defineConfig({
    testDir: "./tests",
    testMatch: "**/*.spec.ts",
    timeout: 60000,
    fullyParallel: false,
    retries: 0,
    workers: 1,
    use: {
        baseURL: "https://demo.realworld.show",
        actionTimeout: 15000,
        navigationTimeout: 30000,
        ignoreHTTPSErrors: true,
        viewport: null,
        channel: "chrome",
        launchOptions: {
            args: ["--start-maximized", "--window-size=1920,1080"],
        },
    },
    projects: [
        {
            name: "Sign Up",
            testMatch: "**/createUser.spec.ts",
        },
        {
            name: "Login",
            testMatch: "**/loginUser.spec.ts",
            dependencies: ["Sign Up"],
        },
        {
            name: "Chrome",
            testIgnore: ["**/createUser.spec.ts", "**/loginUser.spec.ts"],
            dependencies: ["Login"],
        },
    ],
    outputDir: "test-results/",
});