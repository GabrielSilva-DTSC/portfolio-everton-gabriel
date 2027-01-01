import { expect, test } from '@playwright/test';

const base = process.env.BASE_PATH || '/';
const route = base + 'experiencias/eja-consultoria/';

test('tabela da EJA preserva datas, valores, zeros e lacunas sem JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 800 } });
  try {
    const page = await context.newPage();
    await page.goto(new URL(route, baseURL).href);
    const chart = page.locator('[data-eja-chart]');
    await expect(chart.locator('[data-chart-controls]')).toBeHidden();
    await chart.getByText('Ver tabela de valores').press('Enter');
    const table = chart.getByRole('table');
    await expect(table).toBeVisible();
    const rows = table.locator('tbody tr');
    const dates = await rows.locator('time').evaluateAll(times => times.map(time => time.getAttribute('datetime')));
    expect(dates).toEqual(Array.from({ length: 22 }, (_, day) => new Date(Date.UTC(2026, 10, 10 + day)).toISOString().slice(0, 10)));
    const amounts = await rows.evaluateAll(elements => elements.map(row =>
      Array.from(row.querySelectorAll('td'), cell => cell.textContent?.trim() ?? ''),
    ));
    const dailyAmounts = amounts.map(([daily]) => daily);
    expect(dailyAmounts.filter(value => value === 'Em conciliação')).toHaveLength(5);
    expect(dailyAmounts.filter(value => value === 'Sem registro')).toHaveLength(1);
    expect(dailyAmounts.filter(value => /^R\$\s*0,00$/.test(value))).toHaveLength(2);
    const cents = (value: string) => Number(value.replace(/[^\d]/g, ''));
    let sum = 0;
    for (const [daily, total] of amounts) {
      if (!daily.startsWith('R$')) {
        expect(total).toBe(daily);
        continue;
      }
      sum += cents(daily);
      expect(cents(total)).toBe(sum);
    }
    expect(sum).toBe(82859);
    await expect(chart.getByText(/828,59/).first()).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  } finally {
    await context.close();
  }
});

test('gráfico da EJA alterna por teclado e mantém a data selecionada', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(route);
  const chart = page.locator('[data-eja-chart]');
  const output = chart.getByRole('status');
  const date = chart.getByLabel('Data');
  await expect(chart.getByRole('radio', { name: 'Diário' })).toBeChecked();
  await date.press('End');
  await expect(date).toHaveValue('2026-12-01');
  await expect(output).toHaveText(/01\/12\/2026.*Diário.*129,00/);
  await chart.getByRole('radio', { name: 'Diário' }).press('ArrowRight');
  await expect(chart.getByRole('radio', { name: 'Acumulado' })).toBeChecked();
  await expect(chart.locator('[data-chart-series="daily"]')).toBeHidden();
  const accumulated = chart.locator('[data-chart-series="total"]');
  await expect(accumulated).toBeVisible();
  await expect(accumulated.locator('.chart-point')).toHaveCount(16);
  const curve = await accumulated.locator('.chart-line path').getAttribute('d');
  expect(curve?.match(/M/g)).toHaveLength(6);
  expect(curve?.match(/L/g)).toHaveLength(10);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await expect(output).toHaveText(/01\/12\/2026.*Acumulado.*828,59/);
  await date.press('ArrowUp');
  await expect(output).toHaveText(/30\/11\/2026.*Sem registro/);
  await date.selectOption('2026-11-16');
  await expect(output).toHaveText(/16\/11\/2026.*Em conciliação/);
});
