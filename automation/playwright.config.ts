import { defineConfig } from '@playwright/test';
export default defineConfig({ testDir: './tests', timeout: 30_000, use: { baseURL: 'https://automationintesting.online', headless: true, trace: 'retain-on-failure' }, reporter: [['list']] });
