// @ts-check
const { defineConfig, devices } = require('@playwright/test');

/**
 * Playwright Configuration for PixelsSuite.com Testing
 * IT3040 ITPM - Assignment 1 Option 2
 * 
 * This configuration sets up the browser environment for testing
 * the Image Resizing feature on pixelssuite.com
 */
module.exports = defineConfig({
  // Directory containing test files
  testDir: './tests',

  // Maximum time a single test can run (60 seconds)
  timeout: 60000,

  // Maximum time for expect() assertions
  expect: {
    timeout: 10000,
  },

  // Run tests sequentially for reliable results
  fullyParallel: false,

  // Fail the build on CI if test.only is left in source code
  forbidOnly: !!process.env.CI,

  // Retry failed tests once
  retries: 1,

  // Single worker for sequential execution
  workers: 1,

  // Reporter configuration
  reporter: [
    ['html', { open: 'never' }],
    ['list'],
  ],

  // Shared settings for all projects
  use: {
    // Base URL for the website under test
    baseURL: 'https://www.pixelssuite.com',

    // Capture screenshot on failure
    screenshot: 'on',

    // Record trace on first retry
    trace: 'on-first-retry',

    // Browser viewport size
    viewport: { width: 1280, height: 720 },

    // Navigation timeout
    navigationTimeout: 30000,

    // Action timeout
    actionTimeout: 15000,
  },

  // Browser projects to test against
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

  // Output directory for test artifacts
  outputDir: './test-results/',
});
