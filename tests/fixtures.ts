import { test as base, expect, Page } from "@playwright/test";
import MCR from "monocart-coverage-reports";
import { coverageOptions } from "./coverage-options";

export const test = base.extend({
  page: async ({ page, browserName }, use) => {
    if (process.env.PLAYWRIGHT_COVERAGE !== "1" || browserName !== "chromium") {
      await use(page);
      return;
    }

    await page.coverage.startJSCoverage({ resetOnNavigation: false });
    try {
      await use(page);
    } finally {
      const coverage = await page.coverage.stopJSCoverage();
      await MCR(coverageOptions).add(coverage);
    }
  },
});

export { expect };
export type { Page };
