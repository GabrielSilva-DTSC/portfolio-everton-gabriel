import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import process from 'node:process';

const base = process.env.BASE_PATH || '/';
const routes = [
  '',
  'projetos/',
  'projetos/ciape/',
  'projetos/olist/',
  'projetos/mdne/',
  'experiencias/',
  'experiencias/eja-consultoria/',
  'experiencias/dce-ufpb/',
  'experiencias/sondagem-pb/',
  'experiencias/centro-academico/',
  'sobre/',
  'projetos/bi-para-ong/',
  'projetos/iniciacao-cientifica/',
  'trajetoria/ensino-medio-tecnico/',
  'trajetoria/ensino-superior/',
  'termos/',
  'privacidade/',
  '404.html',
];

test('Hero usa a formação do perfil e créditos aparecem somente quando informados', async ({ page }) => {
  await page.goto(base);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Ciência de Dados para Negócios na UFPB');
  await expect(page.locator('#hero-title')).toHaveText('Ciência de Dados para Negócios na UFPB');
  await expect(page.locator('.home-hero-description')).toContainText('graduando em Ciência de Dados para Negócios na Universidade Federal da Paraíba (UFPB)');

  await page.goto(`${base}experiencias/dce-ufpb/`);
  await expect(page.locator('.career-photo figcaption')).toBeVisible();
  await expect(page.locator('.career-photo .media-credit')).toHaveCount(0);

  await page.goto(`${base}experiencias/eja-consultoria/`);
  await expect(page.locator('.career-photo .media-credit')).toHaveText(/Foto de Luiz Monteiro/);
});

for (const width of [320, 390, 768, 1440]) {
  test(`páginas sem transbordamento e recursos válidos em ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', response => { if (response.status() >= 400 && !response.url().endsWith('404.html')) errors.push(`${response.status()} ${response.url()}`); });
    for (const route of routes) {
      await page.goto(`${base}${route}`);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator('h1')).toHaveCount(1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      expect(await page.locator('html').getAttribute('lang')).toBe('pt-BR');
    }
    expect(errors).toEqual([]);
  });
}

for (const route of routes) {
  test(`acessibilidade WCAG na rota ${route || 'início'}`, async ({ page }) => {
    await page.goto(`${base}${route}`);
    const accessibility = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
    expect(accessibility.violations).toEqual([]);
  });
}

test('página de erro sem URL canônica ou Open Graph', async ({ page }) => {
  await page.goto(`${base}404.html`);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Vamos encontrar/);
  await expect(page.locator('link[rel="canonical"], meta[property="og:url"]')).toHaveCount(0);

  const response = await page.goto(`${base}rota-inexistente-para-teste/`);
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Vamos encontrar/);
  await expect(page.locator('link[rel="canonical"], meta[property="og:url"]')).toHaveCount(0);

  if (process.env.SITE_URL) {
    await page.goto(`${base}projetos/`);
    const canonical = new URL(`${base}projetos/`, process.env.SITE_URL).href;
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', canonical);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', canonical);
  }
});

test('menu móvel, destinos diretos, teclado e Escape', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(base);
  const button = page.getByRole('button', { name: 'Menu' });
  const nav = page.getByRole('navigation', { name: 'Navegação principal' });
  await expect(nav).toBeHidden();
  await page.keyboard.press('Tab');
  await expect(page.getByText('Pular para o conteúdo')).toBeFocused();
  await button.focus();
  await page.keyboard.press('Enter');
  await expect(nav).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(nav).toBeHidden();
  await expect(button).toBeFocused();
  await button.click();
  await nav.getByRole('link', { name: 'Projetos', exact: true }).click();
  await expect(page).toHaveURL(`${base}projetos/`);
  await expect(nav).toBeHidden();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Projetos');
  await button.click();
  await expect(nav.getByRole('link', { name: 'Projetos', exact: true })).toHaveAttribute('aria-current', 'page');
  const experiences = nav.locator('summary', { hasText: 'Experiências' });
  await experiences.focus();
  await page.keyboard.press('Enter');
  await expect(nav.getByRole('link', { name: 'EJA Consultoria' })).toBeVisible();
  const accessibility = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
  expect(accessibility.violations).toEqual([]);
});

test('conteúdo e navegação continuam disponíveis sem JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 800 } });
  const page = await context.newPage();
  await page.goto(`http://127.0.0.1:4331${base}`);
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Navegação principal' })).toBeVisible();
  const legal = page.getByRole('navigation', { name: 'Termos e privacidade' });
  await legal.getByRole('link', { name: 'Privacidade' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Aviso de privacidade');
  await page.goBack();
  await page.locator('.project-info').getByRole('link', { name: 'CIAPE' }).click();
  await expect(page.locator('h1')).toHaveText('CIAPE');
  await context.close();
});

test('ícones de tecnologia e CTAs dos projetos se mantêm responsivos e navegáveis', async ({ page }) => {
  const widths = [360, 390, 768, 1280, 1440, 1790];
  const expectedTechnologies = [
    ['Pandas', 'Streamlit'],
    ['PostgreSQL', 'DBeaver', 'Supabase'],
    ['YouTube Data API', 'Pandas', 'spaCy', 'pysentimiento', 'Sentence Transformers', 'scikit-learn', 'Whisper', 'Plotly', 'Streamlit', 'Codex'],
  ];

  for (const width of widths) {
    await page.setViewportSize({ width, height: 1000 });
    for (const route of ['', 'projetos/']) {
      await page.goto(`${base}${route}`);
      await page.evaluate(() => document.fonts.ready);
      const cards = page.locator('.featured-card');
      await expect(cards).toHaveCount(3);

      for (let index = 0; index < expectedTechnologies.length; index += 1) {
        const card = cards.nth(index);
        await expect(card.locator('.technology-chip span')).toHaveText(expectedTechnologies[index]);
        const icons = card.locator('.technology-chip img');
        await expect(icons).toHaveCount(expectedTechnologies[index].length);
        await Promise.all((await icons.all()).map(icon => icon.evaluate(image => (image as HTMLImageElement).decode())));
        expect(await icons.evaluateAll(images => images.every(image => {
          const icon = image as HTMLImageElement;
          return icon.complete && icon.naturalWidth > 0 && icon.width === 16 && icon.height === 16;
        }))).toBe(true);
      }

      const overflow = await cards.evaluateAll(elements => elements.some(card => {
        const nodes = [card, ...Array.from(card.querySelectorAll('*'))];
        return nodes.some(node => node.scrollWidth > node.clientWidth + 1);
      }));
      expect(overflow, `cartão com transbordo em ${width}px na rota ${route}`).toBe(false);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

      if (width >= 1280) {
        const actionLayout = await cards.evaluateAll(elements => elements.map(card => {
          const rect = card.getBoundingClientRect();
          const actionTop = card.querySelector('.project-actions a')!.getBoundingClientRect().top;
          return { cardTop: Math.round(rect.top), cardBottom: Math.round(rect.bottom), actionTop: Math.round(actionTop) };
        }));
        const actionTops = actionLayout.map(card => card.actionTop);
        expect(Math.max(...actionTops) - Math.min(...actionTops), `CTAs desalinhados em ${width}px na rota ${route}: ${JSON.stringify(actionLayout)}`).toBeLessThanOrEqual(2);
      }
    }
  }

  await page.setViewportSize({ width: 1280, height: 1000 });
  await page.goto(`${base}projetos/`);
  const ciapeCard = page.locator('.featured-card').first();
  const demo = ciapeCard.getByRole('link', { name: 'Abrir demonstração' });
  await expect(demo).toHaveAttribute('href', 'https://ciapemvp.streamlit.app/');
  await demo.focus();
  await expect(demo).toBeFocused();
  await ciapeCard.locator('.project-info h3 a').click();
  await expect(page).toHaveURL(`${base}projetos/ciape/`);
  await expect(page.locator('.case-meta .technology-chip span')).toHaveText(['Pandas', 'Streamlit']);

  for (const [slug, technologies] of [['ciape', expectedTechnologies[0]], ['olist', expectedTechnologies[1]], ['mdne', expectedTechnologies[2]]] as const) {
    await page.goto(`${base}projetos/${slug}/`);
    const chips = page.locator('.case-meta .technology-chip');
    await expect(chips.locator('span')).toHaveText(technologies);
    const icons = chips.locator('img');
    await expect(icons).toHaveCount(technologies.length);
    await Promise.all((await icons.all()).map(icon => icon.evaluate(image => (image as HTMLImageElement).decode())));
    expect(await icons.evaluateAll(images => images.every(image => (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0))).toBe(true);
  }
});

test('movimento reduzido e todos os destinos internos válidos', async ({ page, request }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const checked = new Set<string>();
  for (const route of routes) {
    await page.goto(`${base}${route}`);
    expect(await page.locator('h1').evaluate(el => getComputedStyle(el).animationName)).toBe('none');
    const links = await page.locator('a').evaluateAll(nodes => nodes.map(node => ({ href: (node as HTMLAnchorElement).href, raw: node.getAttribute('href') })));
    for (const link of links) {
      expect(link.raw).toBeTruthy();
      expect(link.raw).not.toBe('#');
      const url = new URL(link.href);
      if (url.origin !== 'http://127.0.0.1:4331') continue;
      expect(url.pathname.startsWith(base)).toBe(true);
      if (url.pathname === new URL(page.url()).pathname && url.hash) {
        await expect(page.locator(url.hash)).toHaveCount(1);
      }
      if (!checked.has(url.pathname)) {
        expect((await request.get(url.pathname)).ok()).toBe(true);
        checked.add(url.pathname);
      }
    }
  }
});
