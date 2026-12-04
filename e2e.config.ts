import type { E2EConfig } from 'e2e';
import { web } from '@e2e-dev/web';
import { createOpenAICompatible } from '@ai-sdk/openai-compatible';

// OpenAI-compatible endpoint for agent steps. Values come from the
// environment — never commit a key. Locally (PowerShell):
//   $env:OPENAI_COMPATIBLE_BASE_URL="https://api-maas.teleai.com.cn/v1"
//   $env:OPENAI_COMPATIBLE_API_KEY="sk-..."
//   $env:OPENAI_COMPATIBLE_MODEL="Xing4.1-Preview"
// In CI, the workflow passes them as secrets.
const openaiCompatible = createOpenAICompatible({
  name: 'teleai-maas',
  baseURL: process.env.OPENAI_COMPATIBLE_BASE_URL ?? '',
  apiKey: process.env.OPENAI_COMPATIBLE_API_KEY ?? '',
});

export default {
  agents: {
    default: {
      model: openaiCompatible.chatModel(process.env.OPENAI_COMPATIBLE_MODEL ?? ''),
      system: 'You are a thorough QA agent. Verify every outcome.',
    },
  },
  targets: [
    {
      name: 'web',
      engine: web(),
      app: {
        url: process.env.APP_URL ?? 'http://127.0.0.1:3000',
        // The runner starts the sample app's dev server and stops it when the run ends.
        // reuseExisting: true also lets you start it yourself (npm run dev) first.
        command: {
          executable: 'node',
          args: ['server.mjs'],
          reuseExisting: true,
          log: '.e2e/logs/app.log',
        },
      },
    },
    {
      // Device emulation: webkit engine at phone size (390x844, iPhone-ish).
      // Shares the dev server process with the 'web' target (same command).
      name: 'phone',
      engine: web({ browser: 'webkit', viewport: { width: 390, height: 844 } }),
      app: {
        url: process.env.APP_URL ?? 'http://127.0.0.1:3000',
        command: {
          executable: 'node',
          args: ['server.mjs'],
          reuseExisting: true,
          log: '.e2e/logs/app.log',
        },
      },
    },
    {
      // Sauce Demo: the public demo app, no command needed.
      name: 'saucedemo',
      engine: web(),
      app: { url: 'https://www.saucedemo.com' },
    },
    {
      // Sauce Demo in phone emulation: Chrome window at phone size.
      // NOTE: e2e emulation = viewport size only. No DevTools device mode:
      // no touch-event emulation, no device pixel ratio, no mobile UA unless
      // userAgent is set. For real touch/mobile behavior use @e2e-dev/mobile.
      name: 'saucedemo-phone',
      engine: web({ viewport: { width: 390, height: 844 } }),
      app: { url: 'https://www.saucedemo.com' },
    },
  ],
  credentials: {
    // Public demo data; override per run with E2E_USER_STANDARD_USERNAME / E2E_USER_STANDARD_PASSWORD.
    standard: { username: 'standard_user', password: 'secret_sauce' },
  },
} satisfies E2EConfig;
