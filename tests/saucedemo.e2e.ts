import { test } from '@e2e-dev/web';
import { credentials, expect } from 'e2e';

// Sauce Demo（https://www.saucedemo.com）：用 --target saucedemo 运行。
// 公开演示账号在 e2e.config.ts 的 credentials 中声明。
// 流程由智能体用自然语言目标驱动，关键结果用 expect 固定。
// tags: saucedemo — CI 用 --tag saucedemo / --exclude-tag saucedemo 筛选本文件。
test('登录页显示登录表单', { tags: ['saucedemo'] }, async ({ app, agent }) => {
  await app.open('/');
  await agent.assert('登录页面显示登录表单，包含用户名和密码输入框以及登录按钮');
});

test('密码错误时登录被拒绝，访客停留在登录页', { tags: ['saucedemo'] }, async ({ app, agent, screen }) => {
  await app.open('/');
  await agent.act('使用 standard_user 的用户名和密码 wrong-password 登录');

  await expect(screen.getByRole('alert')).toContainText('do not match');
  await expect(screen.getByLabel('Username')).toBeVisible();
});

test('standard_user 登录后看到商品目录', { tags: ['saucedemo'] }, async ({ app, agent, screen, browser }) => {
  const standard = credentials.user('standard');
  await app.open('/');
  await agent.act('使用演示账号登录', {
    params: { username: standard.username, password: standard.password },
  });

  await expect(browser).toHaveURL(/inventory\.html$/);
  await expect(screen.getByText('Swag Labs')).toBeVisible();
  await expect(screen.getByText('Sauce Labs Backpack')).toBeVisible();
});

test('已登录用户登出后回到登录页', { tags: ['saucedemo'] }, async ({ app, agent, screen }) => {
  const standard = credentials.user('standard');
  await app.open('/');
  await agent.act('使用演示账号登录', {
    params: { username: standard.username, password: standard.password },
  });
  await expect(screen.getByText('Swag Labs')).toBeVisible();

  await agent.act('登出当前账号');

  await expect(screen.getByLabel('Username')).toBeVisible();
});

// 连续操作示例：登录 → 按名称降序排序 → 第一个商品加入购物车 → 登出。
// 一个 test() 内部按顺序写多个步骤；每个 act 之后用 expect 固定结果（让缓存可以回放该步）。
test('登录后按名称降序排列，把第一个商品加入购物车，然后登出', { tags: ['saucedemo'] }, async ({ app, agent, screen, browser }) => {
  const standard = credentials.user('standard');

  // 步骤 1：登录
  await app.open('/');
  await agent.act('使用演示账号登录', {
    params: { username: standard.username, password: standard.password },
  });
  await expect(browser).toHaveURL(/inventory\.html$/);

  // 步骤 2：按名称从 Z 到 A 排序
  await agent.act('把商品排序改为按名称从 Z 到 A');
  await expect(screen.getByRole('combobox', { name: 'Sort products' })).toHaveValue('za');

  // 步骤 3：第一个商品加入购物车
  await agent.act('把当前排在第一位的商品加入购物车');
  await expect(screen.getByRole('button', { name: /Cart, [1-9]/ })).toBeVisible();

  // 步骤 4：登出
  await agent.act('登出当前账号');
  await expect(screen.getByLabel('Username')).toBeVisible();
});
