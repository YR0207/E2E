import { test } from '@e2e-dev/web';
import { expect } from 'e2e';

// The most important user flow: a visitor signs up for a free trial.
// Driven with exact screen actions so it passes without a model.
test('a visitor signs up for a free trial', async ({ app, screen }) => {
  await app.open('/signup.html');

  await screen.getByLabel('Name').fill('Ada Lovelace');
  await screen.getByLabel('Email').fill('ada@example.test');
  await screen.getByRole('button', 'Create account').tap();

  await expect(screen.getByRole('heading', { name: 'Welcome, Ada Lovelace!' })).toBeVisible();
  await expect(screen.getByText('Your free trial starts today.')).toBeVisible();
});

// Agent 驱动版本：由模型选择操作路径，expect 固定最终结果。
test('智能体为 Ada Lovelace 注册试用', async ({ app, agent, screen }) => {
  await app.open('/signup.html');
  await agent.act('以 {name} 的名字和电子邮件 {email} 注册免费试用', {
    params: { name: 'Ada Lovelace', email: 'ada@example.test' },
  });
  await expect(screen.getByRole('heading', { name: 'Welcome, Ada Lovelace!' })).toBeVisible();
});
