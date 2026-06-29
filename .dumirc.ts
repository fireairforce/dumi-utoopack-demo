import { defineConfig } from 'dumi';

export default defineConfig({
  themeConfig: {
    name: 'utoopack-dumi-demo',
  },
  extraRemarkPlugins: [require.resolve('./remark-repro.ts')],
  utoopack: {}
});
