import { test, expect } from "@playwright/test";

test("loads board with five columns and dummy cards", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: "Project Board" })).toBeVisible();
  await expect(page.getByTestId("board")).toBeVisible();
  await expect(page.getByTestId(/^column-col-/)).toHaveCount(5);
  await expect(page.getByText("Research competitors")).toBeVisible();
  await expect(page.getByText("Ship MVP")).toBeVisible();
});
