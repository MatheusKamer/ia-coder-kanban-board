import { test, expect } from "@playwright/test";

test("drags a card to another column", async ({ page }) => {
  await page.goto("/");

  const card = page.getByTestId("card-card-1");
  const destinationColumn = page.getByTestId("column-col-done");

  await expect(card).toBeVisible();
  await expect(destinationColumn.getByText("Research competitors")).not.toBeVisible();

  const handle = page.getByTestId("card-drag-handle-card-1");
  const box = await handle.boundingBox();
  const destBox = await destinationColumn.boundingBox();

  if (!box || !destBox) {
    throw new Error("Could not measure drag targets");
  }

  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(destBox.x + destBox.width / 2, destBox.y + 120, {
    steps: 15,
  });
  await page.mouse.up();

  await expect(destinationColumn.getByText("Research competitors")).toBeVisible();
  await expect(page.getByTestId("column-col-backlog").getByText("Research competitors")).not.toBeVisible();
});
