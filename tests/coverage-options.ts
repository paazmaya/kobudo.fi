import type { CoverageReportOptions } from "monocart-coverage-reports";
import { existsSync } from "node:fs";

const browserOnlyOutput = (sourcePath: string): boolean =>
  sourcePath.startsWith("src/") &&
  /\.[jt]sx?$/.test(sourcePath) &&
  existsSync(sourcePath) &&
  // These modules run during Docusaurus' server build, not in the browser.
  !sourcePath.endsWith("/components/OptimizedImage.tsx") &&
  sourcePath !== "src/theme/MDXComponents/index.tsx" &&
  // This is an adapted vendored search-local implementation; its supported
  // integration points are covered by the project-owned SearchBar wrapper.
  sourcePath !== "src/theme/SearchBar/ForkedSearchBar.jsx";

export const coverageOptions: CoverageReportOptions = {
  outputDir: "./coverage",
  reports: ["lcovonly", "console-summary"],
  entryFilter: "**/assets/js/*.js",
  sourcePath: { "kobudo-fi/src/": "src/" },
  sourceFilter: "src/**",
  outputFilter: (file) => browserOnlyOutput(file.sourcePath),
};
