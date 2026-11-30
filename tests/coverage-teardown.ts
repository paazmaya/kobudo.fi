import MCR from "monocart-coverage-reports";
import { coverageOptions } from "./coverage-options";

export default async function teardown() {
  if (process.env.PLAYWRIGHT_COVERAGE === "1") {
    const report = await MCR(coverageOptions).generate();
    if (!report || report.files.length === 0) {
      throw new Error("No browser coverage was generated");
    }
  }
}
