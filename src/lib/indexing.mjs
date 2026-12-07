/**
 * Single indexing switch for /blank-hoodies-manufacturer/.
 *
 * Set BLANK_HOODIES_INDEXING_ENABLED to true when the page should be indexed.
 * That one change removes:
 *   - the page's <meta name="robots" content="noindex, follow"> (via seo.ts)
 *   - the sitemap exclusion (via astro.config.mjs)
 *   - the X-Robots-Tag: noindex response header (via scripts/sync-indexing-headers.mjs)
 *
 * The held link/llms.txt/llm-instructions changes live on a separate branch and
 * still have to be merged manually when indexing is switched on.
 */
export const BLANK_HOODIES_INDEXING_ENABLED = false;

/** Convenience inverse used by the SEO entry and the sitemap filter. */
export const blankHoodiesNoindex = !BLANK_HOODIES_INDEXING_ENABLED;

/**
 * Single indexing switch for /zip-up-hoodie-manufacturer/.
 *
 * Set ZIP_UP_HOODIES_INDEXING_ENABLED to true when the page should be indexed.
 * That one change removes:
 *   - the page's <meta name="robots" content="noindex, follow"> (via seo.ts)
 *   - the sitemap exclusion (via astro.config.mjs)
 *   - the X-Robots-Tag: noindex response header (via scripts/sync-indexing-headers.mjs)
 *
 * The held link/llms.txt/llm-instructions changes live on a separate branch and
 * still have to be merged manually when indexing is switched on.
 */
export const ZIP_UP_HOODIES_INDEXING_ENABLED = false;

/** Convenience inverse used by the SEO entry and the sitemap filter. */
export const zipUpHoodiesNoindex = !ZIP_UP_HOODIES_INDEXING_ENABLED;

/**
 * Same switch for /puff-print-hoodie-manufacturer/. Set to true when the page
 * should be indexed; meta, sitemap and X-Robots-Tag follow automatically.
 */
export const PUFF_PRINT_HOODIES_INDEXING_ENABLED = false;

export const puffPrintHoodiesNoindex = !PUFF_PRINT_HOODIES_INDEXING_ENABLED;

/**
 * Single indexing switch for /oversized-hoodie-manufacturer/.
 *
 * Set OVERSIZED_HOODIES_INDEXING_ENABLED to true when the page should be
 * indexed. Meta robots, sitemap exclusion and X-Robots-Tag all follow it.
 */
export const OVERSIZED_HOODIES_INDEXING_ENABLED = false;

/** Convenience inverse used by the SEO entry and the sitemap filter. */
export const oversizedHoodiesNoindex = !OVERSIZED_HOODIES_INDEXING_ENABLED;

/**
 * Single indexing switch for /fleece-hoodie-manufacturer/.
 *
 * Set FLEECE_HOODIES_INDEXING_ENABLED to true when the page should be
 * indexed. Meta robots, sitemap exclusion and X-Robots-Tag all follow it.
 */
export const FLEECE_HOODIES_INDEXING_ENABLED = false;

/** Convenience inverse used by the SEO entry and the sitemap filter. */
export const fleeceHoodiesNoindex = !FLEECE_HOODIES_INDEXING_ENABLED;
