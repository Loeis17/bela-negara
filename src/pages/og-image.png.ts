// Generate Open Graph image as PNG — same composition as og-image.svg
import sharp from 'sharp';

const svg = `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#fef9f3"/>

  <text x="80" y="86" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="bold" letter-spacing="3" fill="#6b6560">
    KAMPANYE EDUKASI BELA NEGARA
  </text>
  <text x="1120" y="86" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="bold" letter-spacing="3" fill="#6b6560">
    EDISI 01 / 2026
  </text>
  <line x1="80" y1="112" x2="1120" y2="112" stroke="#0f0f0f" stroke-width="1"/>

  <text x="80" y="300" font-family="Georgia, 'Times New Roman', serif" font-size="116" font-weight="400" letter-spacing="-4" fill="#0f0f0f">
    Bela Negara<tspan fill="#bb0a1e">.</tspan>
  </text>

  <text x="80" y="365" font-family="Georgia, 'Times New Roman', serif" font-size="34" font-style="italic" fill="#6b6560">
    Lima nilai dasar, dibaca lewat kehidupan sehari-hari.
  </text>

  <line x1="80" y1="500" x2="1120" y2="500" stroke="#0f0f0f" stroke-width="2"/>
  <text x="80" y="548" font-family="Arial, Helvetica, sans-serif" font-size="17" font-weight="bold" letter-spacing="3" fill="#bb0a1e">
    5 NILAI · 5 PERSPEKTIF · SATU INDONESIA
  </text>
  <text x="1120" y="548" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="17" letter-spacing="1" fill="#6b6560">
    UPN VETERAN JAWA TIMUR
  </text>
</svg>`;

export const GET = async () => {
  const pngBuffer = await sharp(Buffer.from(svg)).png().toBuffer();

  return new Response(pngBuffer, {
    headers: {
      'content-type': 'image/png',
      'cache-control': 'public, max-age=31536000, immutable',
    },
  });
};
