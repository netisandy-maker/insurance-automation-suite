import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // Where Playwright looks for test files
  testDir: './tests',

  // Run all tests in parallel — faster CI runs
  fullyParallel: true,

  // Fail CI if someone accidentally commits test.only
  forbidOnly: !!process.env.CI,

  // Retry failed tests twice in CI only — not locally
  // Locally, flaky retries hide real bugs
  retries: process.env.CI ? 2 : 0,

  // CI: controlled workers via env var, local: Playwright decides
  workers: process.env.CI ? 4 : undefined,

  // HTML report for CI, list for local readability
  reporter: process.env.CI ? 'html' : 'list',

  use: {
    // Base URL — all page.goto() calls use relative paths
    baseURL: process.env.BASE_URL || 'https://automationexercise.com',

    // Collect trace on first retry only — not every run
    // Traces are large, only useful when debugging failures
    trace: 'on-first-retry',

    // Screenshot only on failure — not every test
    screenshot: 'only-on-failure',

    // Video only on retry — useful for debugging CI failures
    video: 'on-first-retry',
  },

  projects: [
    // Chromium is primary — highest market share, fastest feedback
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    // Firefox for cross-browser coverage on CI only
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    // webkit — Safari coverage, critical for insurance customers on Mac/iOS
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});