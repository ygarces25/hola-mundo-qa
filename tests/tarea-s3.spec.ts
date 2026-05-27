import { test, expect } from '@playwright/test';

test('login exitoso', async ({ page }) => {
  // 1. Abrir la URL bajo test
  await page.goto('https://playground.calidadsinhumo.com/login');

  // 2. Completar el campo de email (data-testid="login-email")
  await page.getByTestId('login-email').fill('ana.garcia@ejemplo.com');

  // 3. Completar el campo de contraseña (data-testid="login-password")
  await page.getByTestId('login-password').fill('Segura2026!');

  // 4. Hacer clic en el botón de iniciar sesión (data-testid="login-submit")
  await page.getByTestId('login-submit').click();

  // 5. Verificar que aparece el mensaje de éxito
  await expect(page.getByText('Has iniciado sesión correctamente.')).toBeVisible();
});
