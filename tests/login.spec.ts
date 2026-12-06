import { test, expect } from '@playwright/test';

// Open the login page before each test
test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
});

// TC-001: Login with valid credentials
test('Login with valid credentials', async ({ page }) => {

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    await expect(page).toHaveURL(/inventory\.html/);

    await expect(
        page.getByText('Products', { exact: true })
    ).toBeVisible();

});

// TC-002: Login with invalid password
test('Login with invalid password', async ({ page }) => {

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('wrong_password');
    await page.locator('#login-button').click();

    const errorMessage = page.locator('[data-test="error"]');

    await expect(errorMessage).toBeVisible();

    await expect(errorMessage).toHaveText(
        'Epic sadface: Username and password do not match any user in this service'
    );

    await expect(page).toHaveURL('https://www.saucedemo.com/');

});

// TC-003: Login with invalid username
test('Login with invalid username', async ({ page }) => {

    await page.locator('#user-name').fill('unknown_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    const errorMessage = page.locator('[data-test="error"]');

    await expect(errorMessage).toBeVisible();

    await expect(errorMessage).toHaveText(
        'Epic sadface: Username and password do not match any user in this service'
    );

    await expect(page).toHaveURL('https://www.saucedemo.com/');

});

// TC-004: Login with empty username
test('Login with empty username', async ({ page }) => {

    await page.locator('#user-name').fill('');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    const errorMessage = page.locator('[data-test="error"]');

    await expect(errorMessage).toBeVisible();

    await expect(errorMessage).toHaveText(
        'Epic sadface: Username is required'
    );

    await expect(page).toHaveURL('https://www.saucedemo.com/');

});

// TC-005: Login with empty password
test('Login with empty password', async ({ page }) => {

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('');
    await page.locator('#login-button').click();

    const errorMessage = page.locator('[data-test="error"]');

    await expect(errorMessage).toBeVisible();

    await expect(errorMessage).toHaveText(
        'Epic sadface: Password is required'
    );

    await expect(page).toHaveURL('https://www.saucedemo.com/');

});

// TC-006: Login with locked-out user
test('Login with locked-out user', async ({ page }) => {

    await page.locator('#user-name').fill('locked_out_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    const errorMessage = page.locator('[data-test="error"]');

    await expect(errorMessage).toBeVisible();

    await expect(errorMessage).toHaveText(
        'Epic sadface: Sorry, this user has been locked out.'
    );

    await expect(page).toHaveURL('https://www.saucedemo.com/');

});

// TC-007: Login with empty credentials
test('Login with empty credentials', async ({ page }) => {

    await page.locator('#user-name').fill('');
    await page.locator('#password').fill('');
    await page.locator('#login-button').click();

    const errorMessage = page.locator('[data-test="error"]');

    await expect(errorMessage).toBeVisible();

    await expect(errorMessage).toHaveText(
        'Epic sadface: Username is required'
    );

    await expect(page).toHaveURL('https://www.saucedemo.com/');

});
