// tests/purchaseFlow.spec.js
const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/loginPage');
const ProductsPage = require('../pages/productsPage');
const CartPage = require('../pages/cartPage');
const CheckoutPage = require('../pages/checkoutPage');

test('Flujo completo de compra en SauceDemo', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  // 1. Ir al login
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  // 2. Seleccionar producto
  await productsPage.addProductToCart('Sauce Labs Backpack');
  await productsPage.goToCart();

  // 3. Ir al carrito y hacer checkout
  await cartPage.checkout();

  // 4. Completar datos de checkout
  await checkoutPage.fillInformation('Juan', 'Perez', '12345');
  await checkoutPage.finish();

  // 5. Verificar mensaje de confirmación
  await expect(checkoutPage.successMessage).toHaveText(
    'Thank you for your order!'
  );
});
