import { test, expect } from "./fixtures";

test.describe("navigation", () => {
  test("should render correctly on homepage", async ({ page }) => {
    await page.goto("/");
    // Scroll to top to ensure navbar is at the top of viewport
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForSelector("nav, .navbar", { state: "visible" });
    const navbar = page.locator("nav, .navbar").first();
    // Ensure navbar is in view at the top
    await navbar.scrollIntoViewIfNeeded();
    await expect(navbar).toHaveScreenshot("visual/navbar-homepage.png");
    // Verify navbar contains expected elements
    await expect(navbar.locator("a").first()).toBeVisible();
  });

  test.describe("mobile in-page navigation", () => {
    test.use({ viewport: { width: 375, height: 667 } });

    test("should render mobile navigation on content page", async ({ page }) => {
      // Navigate to Finnish locale content page
      await page.goto("/historia/taira-shinken");

      const navButton = page.getByRole("button", { name: "Avaa/sulje navigointipalkki" });
      await navButton.waitFor({ state: "visible" });
      await navButton.click();

      // Wait for the mobile navigation drawer to be visible
      const mobileNav = page.getByRole("navigation", { name: "Päävalikko" });
      await mobileNav.waitFor({ state: "visible" });

      // Take visual snapshot of the mobile nav (collapsed state)
      await expect(mobileNav).toHaveScreenshot("visual/mobile-nav.png");

      // Verify mobile nav contains Taira as current page
      const tairaLink = mobileNav.locator("[aria-current='page']");
      await expect(tairaLink).toBeVisible();
      await expect(tairaLink).toContainText("Taira Shinken");

      // Because we are at a sub page, the nav is also in sub nav
      const backButton = page.getByRole("button", { name: /Takaisin päävalikkoon/ });
      await backButton.click();

      // Click to expand the language selector
      const langButton = page.getByRole("button", { name: "Kielet" });
      await langButton.click();

      // Expect to see both English andSuomi options in the mobile menu
      await expect(mobileNav.getByRole("link", { name: "Suomi" })).toBeVisible();
      const englishLink = mobileNav.getByRole("link", { name: "English" });
      await expect(englishLink).toBeVisible();
      await englishLink.click();
      await expect
        .poll(() => page.evaluate(() => localStorage.getItem("kobudo-locale")))
        .toBe("en");
    });
  });
});
