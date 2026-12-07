import { test, expect } from '@playwright/test';

interface LoginTestData {
    name: string;
    username: string;
    password: string;
    expectedError: string;
}

const negativeLoginTests: LoginTestData[] = [
    {
        name: 'Login with invalid password',
        username: 'standard_user',
        password: 'wrong_password',
        expectedError: 'Epic sadface: Username and password do not match any user in this service'
    },
    {
        name: 'Login with invalid username',
        username: 'unknown_user',
        password: 'secret_sauce',
        expectedError: 'Epic sadface: Username and password do not match any user in this service'
    },
    {
        name: 'Login with empty username',
        username: '',
        password: 'secret_sauce',
        expectedError: 'Epic sadface: Username is required'
    },
    {
        name: 'Login with empty password',
        username: 'standard_user',
        password: '',
        expectedError: 'Epic sadface: Password is required'
    },
    {
        name: 'Login with locked-out user',
        username: 'locked_out_user',
        password: 'secret_sauce',
        expectedError: 'Epic sadface: Sorry, this user has been locked out.'
    },
    {
        name: 'Login with empty credentials',
        username: '',
        password: '',
        expectedError: 'Epic sadface: Username is required'
    },
    {
    name: 'Login with invalid credentials',
    username: 'invalid_user',
    password: 'invalid_password',
    expectedError: 'Epic sadface: Username and password do not match any user in this service'
    }

];

test.describe('Login functionality', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
    });

    test('Login with valid credentials', async ({ page }) => {
        await page.locator('#user-name').fill('standard_user');
        await page.locator('#password').fill('secret_sauce');
        await page.locator('#login-button').click();

        await expect(page).toHaveURL(/inventory\.html/);
        await expect(
            page.getByText('Products', { exact: true })
        ).toBeVisible();
    });

    for (const testData of negativeLoginTests) {

        test(testData.name, async ({ page }) => {

            await page.locator('#user-name').fill(testData.username);
            await page.locator('#password').fill(testData.password);
            await page.locator('#login-button').click();

            const errorMessage = page.locator('[data-test="error"]');

            await expect(errorMessage).toBeVisible();
            await expect(errorMessage).toHaveText(testData.expectedError);

            await expect(page).toHaveURL('https://www.saucedemo.com/');

        });
    }
});
