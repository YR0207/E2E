import { test } from '@e2e-dev/web';
import { expect } from 'e2e';

test('the home page greets visitors and offers signup', async ({ app, screen, browser }) => {
  await app.open('/');
  await expect(screen.getByRole('heading', { name: 'Welcome to Acme Demo' })).toBeVisible();
  await expect(screen.getByRole('link', { name: 'Sign up' })).toBeVisible();

  await screen.getByRole('button', 'Sign up for a free trial').tap();
  await expect(browser).toHaveURL(/signup\.html$/);
});
