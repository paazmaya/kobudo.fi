import type { CoverageReportOptions } from "monocart-coverage-reports";

export const coverageOptions: CoverageReportOptions = {
  outputDir: "./coverage",
  reports: ["lcovonly", "console-summary"],
  entryFilter: "**/assets/js/*.js",
  sourcePath: { "kobudo-fi/src/": "src/" },
  sourceFilter: "src/**",
  outputFilter: (file) => file.sourcePath.startsWith("src/") && /\.[jt]sx?$/.test(file.sourcePath),
};
