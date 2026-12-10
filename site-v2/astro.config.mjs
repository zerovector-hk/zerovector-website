import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://zerovector.hk',
  output: 'static',
  trailingSlash: 'ignore',
  // Inline the page layout. Fonts.astro loads cacheable font CSS separately.
  build: { inlineStylesheets: 'always' },
  vite: {
    css: {
      postcss: {
        plugins: [{
          postcssPlugin: 'fontsource-woff2',
          Declaration: {
            src(declaration) {
              if (declaration.source.input.file?.includes('/@fontsource/')) {
                declaration.value = declaration.value.replace(/,\s*url\([^)]*\.woff\)\s*format\(['"]woff['"]\)/g, '');
              }
            },
          },
        }],
      },
    },
  },
});
