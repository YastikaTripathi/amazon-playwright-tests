const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: 2,
  timeout: 120000,
  use: {
    connectOptions: {
      wsEndpoint: `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(JSON.stringify({
        browserName: 'Chrome',
        browserVersion: 'latest',
        'LT:Options': {
          platform: 'Windows 10',
          build: 'Amazon Playwright Tests',
          name: 'iPhone and Galaxy Parallel Tests',
          user: 'yastikatripathi0855',
          accessKey: 'LT_1wM7jKM3IU4edbeiLQucnptIlhQJXujAHt8GlyjdYer1sEM',
          network: true,
          video: true,
          console: true,
        },
      }))}`,
    },
  },
});