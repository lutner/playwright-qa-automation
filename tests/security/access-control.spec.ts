import { test, expect } from '@playwright/test';

const baseUrl = 'https://www.saucedemo.com/';

test.describe('Security - Access Control', () => {

    test('SEC-001: Prevent unauthenticated access to inventory', async ({ page }) => {

        // Access protected page without authentication
        await page.goto(`${baseUrl}inventory.html`);

        // Verify redirection to the login page
        await expect(page).toHaveURL(baseUrl);

        // Verify that the login button is displayed
        await expect(page.locator('#login-button')).toBeVisible();

        // Verify access denial message
        await expect(page.locator('[data-test="error"]')).toContainText(
            'when you are logged in'
        );
    });

    test('SEC-002: Prevent access after logout', async ({ page }) => {

        await page.goto(baseUrl);

        // Log in using valid demo credentials
        await page.locator('#user-name').fill('standard_user');
        await page.locator('#password').fill('secret_sauce');
        await page.locator('#login-button').click();

        await expect(page).toHaveURL(`${baseUrl}inventory.html`);

        // Log out
        await page.locator('#react-burger-menu-btn').click();
        await page.locator('#logout_sidebar_link').click();

        await expect(page).toHaveURL(baseUrl);

        // Attempt to reopen the protected page
        await page.goto(`${baseUrl}inventory.html`);

        // Verify access is denied
        await expect(page).toHaveURL(baseUrl);
        await expect(page.locator('#login-button')).toBeVisible();
    });

    test('SEC-003: Verify password masking', async ({ page }) => {

        await page.goto(baseUrl);

        const passwordField = page.locator('#password');

        await passwordField.fill('secret_sauce');

        // Verify that the password field masks its value
        await expect(passwordField).toHaveAttribute('type', 'password');
    });

});
