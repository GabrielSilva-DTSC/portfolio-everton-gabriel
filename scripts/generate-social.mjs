import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#f8f4ea"/>
  <rect x="0" y="0" width="14" height="630" fill="#075750"/>
  <path d="M72 137H1128M72 519H1128" stroke="#bfc9c2" stroke-width="2"/>
  <text x="72" y="96" font-family="Georgia,DejaVu Serif,serif" font-size="46" fill="#14283b">Everton Gabriel<tspan fill="#075750">.</tspan></text>
  <text x="66" y="307" font-family="Georgia,DejaVu Serif,serif" font-size="100" letter-spacing="-3" fill="#14283b">Ciência de Dados</text>
  <text x="66" y="418" font-family="Georgia,DejaVu Serif,serif" font-size="100" letter-spacing="-3" fill="#075750">para Negócios</text>
  <text x="72" y="570" font-family="Arial,DejaVu Sans,sans-serif" font-size="28" fill="#435566">Análise de dados aplicada a negócios e temas de interesse público</text>
</svg>`;

await mkdir(new URL('../public/og/', import.meta.url), { recursive: true });
await sharp(Buffer.from(svg)).png().toFile(new URL('../public/og/social.png', import.meta.url).pathname);
console.log('Imagem social gerada: public/og/social.png (1200 × 630).');
