import { test, expect } from "./fixtures";

test.describe("search", () => {
  test("should render search modal correctly", async ({ page }) => {
    await page.goto("/");

    // Click the search button using accessibility locator
    const searchButton = page.getByRole("button", { name: "Haku" });
    await searchButton.waitFor({ state: "visible" });
    await searchButton.click();

    // Wait for the search dialog to appear using accessibility role
    const searchDialog = page.getByRole("dialog", { name: "Haku" });
    await searchDialog.waitFor({ state: "visible" });
    await expect(searchDialog).toHaveScreenshot("visual/search-modal.png");
    await expect(searchDialog).toMatchAriaSnapshot(`
    - dialog "Haku":
      - strong: Hae sivustolta
      - button "Sulje": x
      - combobox "Haku" [expanded]
    `);

    // Fill in a search and check that one expected result is visible
    await page.getByRole("combobox", { name: "Haku" }).fill("taira");
    await expect(page.getByRole("option", { name: "Taira Shinkenin oppilaat" })).toBeVisible();

    // Click on the backdrop, assumed position
    await page.mouse.click(1, 1);

    // Verify search dialog is closed
    await searchDialog.waitFor({ state: "hidden" });
    await expect(searchDialog).not.toBeVisible();
  });

  test("should open and close search with keyboard shortcuts", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });

    // Open search using Ctrl+K keyboard shortcut
    //await page.keyboard.press("ControlOrMeta+k", {delay: 100});

    await page.keyboard.down("Control");
    await page.keyboard.press("k");
    await page.keyboard.up("Control");

    // Verify search dialog appears
    const searchDialog = page.getByRole("dialog", { name: "Haku" });
    await searchDialog.waitFor({ state: "visible" });

    // Verify the search input is focused
    const searchInput = page.getByRole("combobox", { name: "Haku" });
    await expect(searchInput).toBeFocused();

    // Close the search dialog using Escape key
    await page.keyboard.press("Escape");
    await searchDialog.waitFor({ state: "hidden" });
    await expect(searchDialog).not.toBeVisible();
  });

  test("should clear, search, and navigate to a result", async ({ page, browserName }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Haku" }).click();
    const input = page.getByRole("combobox", { name: "Haku" });

    await input.fill("taira");
    const clear = page
      .getByRole("dialog", { name: "Haku" })
      .locator('button[class*="searchClearButton"]');
    await clear.dispatchEvent("click");
    if (browserName === "webkit") {
      await input.fill("");
    }
    await expect(input).toHaveValue("");

    await input.fill("taira");
    await expect(page.getByRole("link", { name: "Näytä kaikki tulokset" })).toBeVisible();
    await page
      .getByRole("link", { name: "Näytä kaikki tulokset" })
      .click();
    await expect(page).toHaveURL(/\/search\/\?q=taira/);

    await page.goto("/");
    await page.getByRole("button", { name: "Haku" }).click();
    await page.getByRole("combobox", { name: "Haku" }).fill("taira");
    await page.getByRole("option", { name: "Taira Shinkenin oppilaat" }).click();
    await expect(page).toHaveURL(/\/tyylit\/tairan-oppilaat/);
  });

  test("should trap focus and render an empty search result", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Haku" }).click();
    const dialog = page.getByRole("dialog", { name: "Haku" });
    const focusable = dialog.locator(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    const last = focusable.last();
    await last.focus();
    await page.keyboard.press("Tab");
    await expect(focusable.first()).toBeFocused();
    await page.keyboard.press("Shift+Tab");
    await expect(last).toBeFocused();

    await page.getByRole("combobox", { name: "Haku" }).fill("not-a-real-search-result");
    await expect(page.getByText("Ei hakutuloksia")).toBeVisible();
  });
});
