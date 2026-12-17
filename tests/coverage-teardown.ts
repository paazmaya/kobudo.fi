import MCR from "monocart-coverage-reports";
import { readFile } from "node:fs/promises";
import { coverageOptions } from "./coverage-options";

export default async function teardown() {
  if (process.env.PLAYWRIGHT_COVERAGE === "1") {
    const report = await MCR(coverageOptions).generate();
    if (!report || report.files.length === 0) {
      throw new Error("No browser coverage was generated");
    }
    const lcov = await readFile("coverage/lcov.info", "utf8");
    const sourceRecords = lcov.split("end_of_record").filter((record) => record.includes("SF:src/"));
    if (
      sourceRecords.length === 0 ||
      !sourceRecords.some((record) => /^DA:\d+,[1-9]\d*$/mu.test(record))
    ) {
      throw new Error("Coverage contains no executed project source files");
    }
    const lines = [...lcov.matchAll(/^DA:\d+,(\d+)$/gmu)];
    const covered = lines.filter((match) => Number(match[1]) > 0).length;
    const percentage = lines.length === 0 ? 0 : (covered / lines.length) * 100;
    if (percentage < 99) {
      throw new Error(
        `Browser LCOV line coverage ${percentage.toFixed(2)}% is below the required 99.0%`,
      );
    }
  }
}
