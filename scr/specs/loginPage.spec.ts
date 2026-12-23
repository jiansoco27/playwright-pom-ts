import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { credentials } from '../fixtures/credentials';

test.describe('Login Page', () => {
    test('login with valid credentials', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await page.goto('/');
        await loginPage.enterUsername(credentials.user.username);
        await loginPage.enterPassword(credentials.user.password);
        await loginPage.clickLoginButton();
        await expect(page).toHaveURL('/inventory.html'); 
    });
});