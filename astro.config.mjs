import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ledshic.github.io',
  output: 'static',
  base: '/notebook',
  i18n: {
    defaultLocale: 'zh-CN',
    locales: ['zh-CN', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
