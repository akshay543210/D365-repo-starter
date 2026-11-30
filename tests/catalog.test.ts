import { describe, expect, it } from "vitest";
import {
  completionPercent,
  demoProgress,
  demoTopic,
  modules,
  technologies,
} from "../src/catalog";

describe("workspace catalog", () => {
  it("has ten unique modules and valid technology and topic links", () => {
    const paths = new Set<string>(modules.map(({ path }) => path));
    expect(paths.size).toBe(10);
    for (const { path } of technologies) expect(paths.has(path)).toBe(true);
    for (const section of demoTopic.sections) {
      if ("path" in section) expect(paths.has(section.path)).toBe(true);
    }
  });

  it("derives sample totals from the skills and bounds progress", () => {
    expect(demoProgress.completed).toBe(11);
    expect(demoProgress.total).toBe(18);
    expect(completionPercent(2, 3)).toBe(67);
    expect(completionPercent(3, 2)).toBe(100);
    expect(completionPercent(-1, 2)).toBe(0);
    expect(completionPercent(3, 0)).toBe(0);
  });
});
