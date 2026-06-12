import { test, expect } from "@playwright/test";

test("adds and deletes a card", async ({ page }) => {
  await page.goto("/");

  const column = page.getByTestId("column-col-todo");
  await column.getByTestId("add-card-button-col-todo").click();

  await page.getByTestId("add-card-title").fill("E2E test card");
  await page.getByTestId("add-card-details").fill("Created by Playwright");
  await page.getByTestId("add-card-submit").click();

  const newCard = page.getByText("E2E test card");
  await expect(newCard).toBeVisible();

  const card = page.locator('[data-testid^="card-card-"]').filter({
    hasText: "E2E test card",
  });
  const cardTestId = await card.getAttribute("data-testid");
  const cardId = cardTestId!.replace("card-", "");

  await page.getByTestId(`card-delete-${cardId}`).click({ force: true });
  await expect(newCard).not.toBeVisible();
});
