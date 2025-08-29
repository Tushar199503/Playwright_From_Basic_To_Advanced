import {test,expect} from '@playwright/test';

test('basic test', async ({ page }) => {
    await page.goto('https://example.com');
    const title = await page.title();
    expect(title).toBe('Example Domain');
});

test('another test', async ({ page }) => {
    expect("Tushar Gupta").toBe('Tushar Gupta');
});
