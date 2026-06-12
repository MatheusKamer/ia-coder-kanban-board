import { test, expect } from "@playwright/test";

test("renames a column", async ({ page }) => {
  await page.goto("/");

  const column = page.getByTestId("column-col-backlog");
  await column.getByTestId("column-title").click();

  const input = column.getByTestId("column-title-input");
  await input.fill("Ideas");
  await input.press("Enter");

  await expect(column.getByTestId("column-title")).toHaveText("Ideas");
});
