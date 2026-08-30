import {test, expect} from "@playwright/test"

test.beforeEach( async({page}) => {
  await page.goto('/')
})

test('inpu fields assignment', async ({page}) => {
  await page.getByRole('link', { name: 'Pet Types' }).click()
  await expect(page.getByRole('heading', { name: 'Pet Types' })).toHaveText('Pet Types');
  await page.getByRole('button', { name: 'Edit' }).first().click();
  await expect(page.getByRole('heading', { name: 'Edit Pet Type' })).toHaveText('Edit Pet Type');
  const nameInput = page.locator('#name');
  await nameInput.click();
  await nameInput.press('Control+A');
  await nameInput.pressSequentially('rabbit');
  await page.getByRole('button', { name: 'Update' }).click();
  await expect(page.locator('[id="0"]')).toHaveValue('rabbit');
  await page.getByRole('button', { name: 'Edit' }).first().click();
  await nameInput.click();
  await nameInput.press('Control+A');
  await nameInput.pressSequentially('cat');
  await page.getByRole('button', { name: 'Update' }).click();
  await expect(page.locator('[id="0"]')).toHaveValue('cat');
});