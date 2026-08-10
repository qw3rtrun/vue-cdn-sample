import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig(({ mode }) => {
  const isLib = mode === 'lib'

  return {
    base: './',
    build: {
      outDir: 'dist',
      emptyOutDir: !isLib,
      ...(isLib ? {
        lib: {
          entry: resolve(import.meta.dirname, 'src/main.ts'),
          name: 'VueCdnSample',
          fileName: 'vue-cdn-sample',
        },
        rollupOptions: {
          external: ['vue'],
          output: {
            globals: {
              vue: 'Vue',
            },
          },
        },
      } : {}),
    },
  }
})
