import { test, expect } from '@playwright/test';

test.describe('Portada', () => {
  for (const width of [390, 768, 1440]) {
    test(`sin desbordes ni imágenes rotas a ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/');
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Hago que el agua conteste.');
      await page.evaluate(() => document.querySelectorAll('img').forEach((i) => { i.loading = 'eager'; }));
      await expect.poll(() => page.evaluate(() => [...document.images].filter((i) => !i.naturalWidth).map((i) => i.src))).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    });
  }

  test('el agente no da dosis de cloro', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /cloro/ }).click();
    await expect(page.locator('#chat')).toContainText('Eso no se lo puedo calcular');
    await expect(page.getByRole('button', { name: /cloro/ })).toHaveAttribute('aria-pressed', 'true');
  });

  test('el simulador se abre dentro de la página en escritorio', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await page.getByRole('link', { name: 'Recorrer la planta' }).click();
    await expect(page.locator('#visor iframe')).toHaveAttribute('src', '/ptl-buenaventura/');
  });

  test('las direcciones antiguas de las fichas siguen funcionando', async ({ page }) => {
    await page.goto('/#proyecto/plantas-lixiviados-bma');
    await expect(page).toHaveURL(/\/trayectoria\/#proyecto\/plantas-lixiviados-bma$/);
    await expect(page.getByRole('dialog')).toBeVisible();
  });

  test('los enlaces internos existen', async ({ page, request }) => {
    await page.goto('/');
    const rutas = await page.evaluate(() => [...new Set([...document.links].filter((a) => a.origin === location.origin).map((a) => a.pathname))]);
    for (const ruta of rutas) expect((await request.get(ruta)).status(), ruta).toBe(200);
  });
});
