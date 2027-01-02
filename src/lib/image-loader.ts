'use client';

import type { ImageLoaderProps } from 'next/image';

const TMDB_PREFIX = 'https://image.tmdb.org/t/p/';
const TMDB_WIDTHS = [185, 300, 342, 500, 780, 1280] as const;

export default function imageLoader({ src, width }: ImageLoaderProps): string {
  if (!src.startsWith(TMDB_PREFIX)) {
    return src;
  }

  const rest = src.slice(TMDB_PREFIX.length);
  const slashIndex = rest.indexOf('/');
  if (slashIndex === -1) return src;

  const currentSize = rest.slice(0, slashIndex);
  const path = rest.slice(slashIndex);

  // Respect explicit numeric caps set by callers (e.g. w500 on cards, w1280 on hero).
  const maxSize = currentSize === 'original'
    ? Infinity
    : currentSize.startsWith('w')
      ? Number(currentSize.slice(1))
      : NaN;

  if (!Number.isFinite(maxSize) && maxSize !== Infinity) {
    return src;
  }

  if (currentSize === 'original' && width > 1280) {
    return `${TMDB_PREFIX}original${path}`;
  }

  let chosen: number = TMDB_WIDTHS.find((w) => w >= width) ?? 1280;
  if (Number.isFinite(maxSize) && chosen > maxSize) {
    chosen = maxSize;
  }

  return `${TMDB_PREFIX}w${chosen}${path}`;
}
