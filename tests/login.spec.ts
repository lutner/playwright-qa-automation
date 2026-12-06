import { test, expect } from '@playwright/test';

test('Login with valid credentials', async ({ page }) => {

    // Open the login page
    await page.goto('https://www.saucedemo.com/');

    // Enter username
    await page.locator('#user-name').fill('standard_user');

    // Enter password
    await page.locator('#password').fill('secret_sauce');

    // Click the login button
    await page.locator('#login-button').click();

    // Verify successful login
    await expect(page).toHaveURL(/inventory\.html/);

    // Verify that the products page is displayed
    await expect(page.getByText('Products', { exact: true })).toBeVisible();

});


test('Login with invalid password', async ({ page }) => {

    // Open the website
    await page.goto('https://www.saucedemo.com/');

    // Enter valid username
    await page.locator('#user-name').fill('standard_user');

    // Enter invalid password
    await page.locator('#password').fill('wrong_password');

    // Click the login button
    await page.locator('#login-button').click();

    // Define error message locator
    const errorMessage = page.locator('[data-test="error"]');

    // Verify that the error message is visible
    await expect(errorMessage).toBeVisible();

    // Verify the error message text
    await expect(errorMessage).toHaveText(
        'Epic sadface: Username and password do not match any user in this service'
    );

    // Verify that the user remains on the login page
    await expect(page).toHaveURL('https://www.saucedemo.com/');

});