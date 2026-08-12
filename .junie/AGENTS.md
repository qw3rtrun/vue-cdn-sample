# Developer Guide: vue-cdn-sample

This project is a Vite-powered Vue.js + TypeScript application designed to be used both as a standalone web app and as a library (UMD/ESM) via CDN.

## 1. Build & Configuration

### Environment Requirements
- **Node.js**: `^24.19.0` or `>=24.29.0` (Recommended)
- **Package Manager**: `npm`

### Setup
```bash
npm install
```

### Build Commands
The project supports two main build targets:
- **Standard Build**: Generates a standalone web application in `dist/`.
- **Library Build**: Generates UMD and ESM bundles for CDN usage.

To run both builds:
```bash
npm run build
```

The library build configuration is located in `vite.config.ts` under the `isLib` condition. It externals `vue` and expects it to be available as a global `Vue` variable in UMD mode.

## 2. Testing Information

### Recommended Framework
The project is best tested using **Vitest**, as it integrates directly with the Vite configuration.

### Running Tests
Once a testing framework is configured (e.g., `npm install -D vitest`), you can run tests using:
```bash
npm test
```

### Adding New Tests
1. Create a file with the `.test.ts` extension (e.g., `src/components/Counter.test.ts`).
2. Use `vitest` globals or imports (`describe`, `it`, `expect`).
3. For testing Vue components, use `@vue/test-utils`.
4. Ensure a DOM environment like `happy-dom` is configured in `vite.config.ts`.

### Example Test (`src/components/Counter.test.ts`)
```typescript
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Counter from './Counter.vue'

describe('Counter.vue', () => {
  it('should initialize counter to 0 and update on click', async () => {
    const wrapper = mount(Counter)
    const button = wrapper.find('button')

    expect(button.text()).toBe('Count is 0')

    await button.trigger('click')
    expect(button.text()).toBe('Count is 1')
  })
})
```

## 3. Additional Development Information

### Code Style
- **TypeScript**: The project uses strict TypeScript settings (`tsconfig.json`).
- **Formatting**: Follow the existing pattern of no semicolons and 2-space indentation.
- **Vite Configuration**: Note that `vite.config.ts` uses the `mode` parameter to switch between application and library builds. The `emptyOutDir` option is disabled for the library build to prevent it from wiping the standard build output if run sequentially.

### Library Entry Point
The library entry point is `src/main.ts`. When built as a library, it exports the `VueCdnSample` global.

### Library Usage & Parameters
When using the project as a library via CDN, you can pass initial parameters to the application by calling the `mountApp` function.

```javascript
// Example CDN usage
VueCdnSample.mountApp('#app', { initialCount: 42 })
```

The root `App.vue` component accepts the following props:
- `initialCount`: (Number) The starting value for the counter (defaults to 0).
