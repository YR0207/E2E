import { test } from '@e2e-dev/web';
import { expect } from 'e2e';

test('signup rejects an invalid email', async ({ app, screen }) => {
  await app.open('/signup.html');
  await screen.getByLabel('Name').fill('Ada Lovelace');
  await screen.getByLabel('Email').fill('not-an-email');
  await screen.getByRole('button', 'Create account').tap();

  await expect(screen.getByRole('alert')).toContainText('valid email');
  await expect(screen.getByRole('heading', { name: 'Create your account' })).toBeVisible();
});

test('signup rejects an empty form', async ({ app, screen }) => {
  await app.open('/signup.html');
  await screen.getByRole('button', 'Create account').tap();

  await expect(screen.getByRole('alert')).toContainText('fill in your name and email');
});
