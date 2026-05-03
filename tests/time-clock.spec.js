import { test, expect } from '@playwright/test';

//Acessar página de login
test('Clock in e Clock out', async ({ page }) => {
await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  
//Realizar login
await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
await page.getByRole('button', { name: 'Login' }).click();

// Validar login com sucesso
await expect(page).toHaveURL(/dashboard/);

// Navegar para o módulo Time
await page.getByRole('link', { name: 'Time' }).click();
await page.getByText('Attendance').click();
await page.getByRole('menuitem', { name: 'Employee Records' }).click();

//Validar que estou na página de registos
await expect(page).toHaveURL(/viewAttendanceRecord/);

//Preencher nome, data e horário
await page.getByRole('textbox', { name: 'Type for hints...' }).fill('Timothy Lewis Amiano');
await page.getByText('Timothy Lewis Amiano').click();
await page.locator('form').getByRole('button', { name: 'View' }).click();

// Registar entrada
await page.getByRole('button', { name: 'Add' }).click();
await page.getByRole('button', { name: 'In' }).click();

//Registar saída
await page.getByRole('button', { name: 'Add' }).click();
await page.getByRole('button', { name: 'Out' }).click();

//Verificar se o registo foi feito
await page.pause();

});