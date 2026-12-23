import { defineConfig } from 'vitest/config';
import path from 'node:path';
export default defineConfig({resolve:{alias:{'@':path.resolve('src')}},test:{environment:'jsdom',include:['src/test/**/*.test.ts','src/test/**/*.test.tsx'],setupFiles:['./src/test/setup.ts'],maxWorkers:2}});
