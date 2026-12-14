import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright configuration.
 * UI tests run against SauceDemo (a public demo e-commerce app);
 * API tests run against JSONPlaceholder (a public fake REST API).
 * Both base URLs can be overridden through environment variables.
 */
export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: {
    timeout: 5_000,
  },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
  ],
  use: {
    baseURL: process.env.BASE_URL ?? 'https://www.saucedemo.com',
    // SauceDemo marks elements with data-test (not data-testid).
    testIdAttribute: 'data-test',
    // Optional: point Playwright at a system Chromium instead of the
    // bundled download (useful in locked-down CI/sandbox environments).
    launchOptions: {
      ...(process.env.CHROMIUM_EXECUTABLE_PATH
        ? { executablePath: process.env.CHROMIUM_EXECUTABLE_PATH }
        : {}),
    },
    // Respect a proxy from the environment (corporate / sandboxed CI).
    // Applies to both the browser context and API requests.
    ...(proxyFromEnv() ? { proxy: proxyFromEnv() } : {}),
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});

/** Parse HTTPS_PROXY (which may embed credentials) into Playwright's proxy shape. */
function proxyFromEnv(): { server: string; username?: string; password?: string } | undefined {
  const raw = process.env.HTTPS_PROXY;
  if (!raw) return undefined;
  try {
    const url = new URL(raw);
    return {
      server: `${url.protocol}//${url.host}`,
      username: url.username ? decodeURIComponent(url.username) : undefined,
      password: url.password ? decodeURIComponent(url.password) : undefined,
    };
  } catch {
    return { server: raw };
  }
}
