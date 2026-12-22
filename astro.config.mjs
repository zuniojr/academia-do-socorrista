import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel/serverless';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  output: 'hybrid',
  adapter: vercel(),
  site: 'https://www.academiadosocorrista.com.br',
  build: {
    inlineStylesheets: 'always',
  },
  integrations: [sitemap({
    filter: (page) => !/\/(admin|api)(\/|$)/.test(page) && !['/teste-home/','/v1/','/1t/','/21-2/','/braga/','/obrigado/','/ch-obrigado/','/raf/','/recuperacao-de-afogados/'].some((r) => page.endsWith(r)),
  })],
});

