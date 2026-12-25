import { getImage } from 'astro:assets';

/**
 * Baut ein srcset aus einem importierten Bild, je Breite als eigene WebP-Datei.
 * Breiten, die größer als das Original sind, entfallen.
 */
export async function srcset(bild: { src: string; width: number }, breiten: number[], qualitaet = 72): Promise<string> {
  const passend = breiten.filter((w) => w <= bild.width);
  const teile = await Promise.all(passend.map(async (w) => {
    const v = await getImage({ src: bild as any, width: w, format: 'webp', quality: qualitaet });
    return `${v.src} ${w}w`;
  }));
  return teile.join(', ');
}
