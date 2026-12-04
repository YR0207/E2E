import { test } from '@e2e-dev/web';
import { expect } from 'e2e';

test('a member upgrades to the Pro plan', async ({ app, screen }) => {
  await app.open('/dashboard.html');
  await expect(screen.getByText('You are on the Free plan.')).toBeVisible();

  await screen.getByRole('button', 'Upgrade to Pro').tap();

  await expect(screen.getByText('You are on the Pro plan.')).toBeVisible();
  await expect(screen.getByText('Upgraded to the Pro plan.')).toBeVisible();
});
