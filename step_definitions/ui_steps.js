const { Given, When, Then, After } = require('@cucumber/cucumber');
const { chromium, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/login_page');

Given('que el usuario navega a la página de inicio de sesión', async function () {
  this.browser = await chromium.launch({
    headless: process.env.HEADLESS === 'true',
    slowMo: 50
  });
  this.page = await this.browser.newPage();
  this.loginPage = new LoginPage(this.page);
  await this.loginPage.navigate();
});

When('el usuario ingresa el correo electrónico {string} y la contraseña {string}', async function (email, password) {
  await this.loginPage.fillCredentials(email, password);
});

When('hace clic en el botón de ingresar', async function () {
  await this.loginPage.submit();
});

Then('el usuario debe ser redirigido a la pantalla principal de la lista de contactos', async function () {
  await this.page.waitForURL('**/contactList');
  const currentURL = this.page.url();
  expect(currentURL.includes('contactList')).toBeTruthy();
});

Then('el sistema debe mostrar un mensaje de error indicando {string}', async function (expectedError) {
  const actualError = await this.loginPage.getErrorMessage();
  expect(actualError).toBe(expectedError);
});

After(async function () {
  if (this.page) await this.page.close();
  if (this.browser) await this.browser.close();
});