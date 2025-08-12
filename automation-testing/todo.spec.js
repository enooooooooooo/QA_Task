const { test, expect } = require('@playwright/test');

test('タスク追加テスト', async ({ page }) => {
  // TodoMVC React版サイトへアクセス
  await page.goto('https://demo.playwright.dev/todomvc/');

  // 新規タスク入力欄に文字入力しEnterキー
  await page.fill('.new-todo', '自動化テストのタスク');
  await page.keyboard.press('Enter');

  // 追加された最初のタスクのテキストが合っているか確認
  const firstTask = page.locator('.todo-list li').first();
  await expect(firstTask).toHaveText('自動化テストのタスク');

  // スクリーンショットを保存（結果フォルダは後で作成）
  await page.screenshot({ path: 'results/add-task.png' });
});
