import { rm } from "node:fs/promises";
import MCR from "monocart-coverage-reports";
import { coverageOptions } from "./coverage-options";

export default async function setup() {
  if (process.env.PLAYWRIGHT_COVERAGE === "1") {
    await MCR(coverageOptions).cleanCache();
    await rm("coverage/lcov.info", { force: true });
  }
}
