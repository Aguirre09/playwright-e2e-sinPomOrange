import { test, expect } from '@playwright/test';

// test.describe.serial agrupa los escenarios y garantiza que se ejecuten en ORDEN secuencial
test.describe.serial('Flujo de Pruebas en OrangeHRM - SIN POM', () => {

  // Escenario 1: Login exitoso con credenciales válidas
  test('1. Debe iniciar sesión con credenciales válidas', async ({ page }) => {
    // Navega a la URL de login de la aplicación
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // Llena el campo del usuario buscando por el selector del nombre del input
    await page.locator('input[name="username"]').fill('Admin');

    // Llena el campo de la contraseña
    await page.locator('input[name="password"]').fill('admin123');

    // Hace clic en el botón de tipo submit para iniciar sesión
    await page.locator('button[type="submit"]').click();

    // Valida que la URL actual contenga la palabra 'dashboard' para confirmar el acceso
    await expect(page).toHaveURL(/.*dashboard/);

    // Valida que el título principal de la página sea visible y contenga "Dashboard"
    await expect(page.locator('h6.oxd-topbar-header-breadcrumb-module')).toHaveText('Dashboard');
  });

  // Escenario 2: Intentar login con credenciales inválidas
  test('2. Debe mostrar error con credenciales inválidas', async ({ page }) => {
    // Navega a la página de login
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // Ingresa un usuario incorrecto
    await page.locator('input[name="username"]').fill('UsuarioInvalido');

    // Ingresa una clave incorrecta
    await page.locator('input[name="password"]').fill('ClaveErronea123');

    // Presiona el botón de inicio de sesión
    await page.locator('button[type="submit"]').click();

    // Captura el elemento que despliega el mensaje de alerta de error
    const alertMessage = page.locator('.oxd-alert-content-text');

    // Valida que el mensaje de alerta sea visible en pantalla
    await expect(alertMessage).toBeVisible();

    // Valida que el texto del mensaje diga estrictamente "Invalid credentials"
    await expect(alertMessage).toHaveText('Invalid credentials');
  });

  // Escenario 3: Navegar al menú de Administración desde el Dashboard
  test('3. Debe ingresar al módulo de Admin exitosamente', async ({ page }) => {
    // Navega a la URL de la aplicación
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // Realiza el login previo para poder acceder al menú interno
    await page.locator('input[name="username"]').fill('Admin');
    await page.locator('input[name="password"]').fill('admin123');
    await page.locator('button[type="submit"]').click();

    // Busca en la barra lateral el enlace cuya propiedad contenga el texto "Admin" y hace clic
    await page.locator('a.oxd-main-menu-item', { hasText: 'Admin' }).click();

    // Valida que la URL ahora contenga 'admin/viewSystemUsers'
    await expect(page).toHaveURL(/.*admin\/viewSystemUsers/);

    // Valida que el título superior cambie a la categoría "Admin"
    await expect(page.locator('h6.oxd-topbar-header-breadcrumb-module')).toHaveText('Admin');
  });

});