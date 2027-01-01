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
    await expect(table.getByRole('columnheader', { name: 'Meta acumulada' })).toBeVisible();
    const dailyAmounts = amounts.map(([daily]) => daily);
    expect(dailyAmounts.every(value => value.startsWith('R$') || value === 'Sem registro')).toBe(true);
    expect(dailyAmounts.filter(value => value === 'Sem registro')).toHaveLength(1);
    expect(dates.filter((_, index) => /^R\$\s*0,00$/.test(dailyAmounts[index]))).toEqual(['2026-11-15', '2026-11-21', '2026-11-29']);
    const cents = (value: string) => Number(value.replace(/[^\d]/g, ''));
    let sum = 0;
    let goalSum = 0;
    for (const [daily, total, goal] of amounts) {
      if (!daily.startsWith('R$')) {
        expect(total).toBe(daily);
        expect(goal).toBe(daily);
        continue;
      }
      sum += cents(daily);
      goalSum += 5000;
      expect(cents(total)).toBe(sum);
      expect(cents(goal)).toBe(goalSum);
    }
    expect(sum).toBe(112424);
    expect(goalSum).toBe(105000);
    await expect(chart.getByText(/1\.124,24/).first()).toBeVisible();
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
  await expect(chart.getByRole('radio', { name: 'Acumulado' })).toBeChecked();
  await date.press('End');
  await expect(date).toHaveValue('2026-12-01');
  await expect(output).toHaveText(/01\/12\/2026.*Lançamentos acumulados.*1\.124,24.*Meta individual acumulada.*1\.050,00/);
  await chart.getByRole('radio', { name: 'Acumulado' }).press('ArrowLeft');
  await expect(chart.getByRole('radio', { name: 'Diário' })).toBeChecked();
  await expect(output).toHaveText(/01\/12\/2026.*Diário.*129,00/);
  await chart.getByRole('radio', { name: 'Diário' }).press('ArrowRight');
  await expect(chart.getByRole('radio', { name: 'Acumulado' })).toBeChecked();
  await expect(chart.locator('[data-chart-series="daily"]')).toBeHidden();
  const accumulated = chart.locator('[data-chart-series="total"]');
  await expect(accumulated).toBeVisible();
  const chartCurves = [
    { path: '.chart-launch-line', marker: '.chart-point', total: 112424 },
    { path: '.chart-goal-line', marker: '.chart-goal-point', total: 105000 },
  ];
  for (const { path, marker, total } of chartCurves) {
    await expect(accumulated.locator(marker)).toHaveCount(21);
    const curve = await accumulated.locator(path).getAttribute('d');
    expect(curve?.match(/M/g)).toHaveLength(2);
    expect(curve?.match(/L/g)).toHaveLength(19);
    expect(curve).not.toMatch(/[ML]20\.5,/);
    expect(curve).toContain(`M21.5,${(112424 - total) / 112424 * 100}`);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await date.press('ArrowUp');
  await expect(output).toHaveText(/30\/11\/2026.*Lançamentos acumulados: Sem registro.*Meta individual acumulada: Sem registro/);
  await date.selectOption('2026-11-29');
  await expect(output).toHaveText(/29\/11\/2026.*Lançamentos acumulados.*995,24.*Meta individual acumulada.*1\.000,00/);
});
