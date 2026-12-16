import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'xaostech-blog',
    compatibilityDate: '2025-12-31',
    compatibilityFlags: ['nodejs_compat', 'disable_nodejs_process_v2'],
    env: {
      SESSIONS_KV: bindings.kv({ id: process.env.KV_SESSIONS_ID }),
      API: bindings.worker({ worker: 'xaostech-api' }),
    },
  },
});
