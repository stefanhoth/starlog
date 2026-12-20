import { defineConfig } from '@playwright/test';

const baseURL = process.env.E2E_BASE_URL ?? 'http://localhost:5173';

// On a local Mac, use the installed Google Chrome so no Playwright Chromium has to be
// downloaded. CI and Linux (Docker, cloud) keep the Chromium pinned by the Playwright version.
const channel = process.platform === 'darwin' && !process.env.CI ? 'chrome' : undefined;

export default defineConfig({
  testDir: './tests',
  use: {
    baseURL,
  },
  // Only spin up a local dev server when no external preview URL was given.
  webServer: process.env.E2E_BASE_URL
    ? undefined
    : {
        command: 'npm run dev',
        url: baseURL,
        reuseExistingServer: !process.env.CI,
      },
  projects: [{ name: 'chromium', use: { browserName: 'chromium', channel } }],
});
