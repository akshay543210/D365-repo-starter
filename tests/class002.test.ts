import { describe, expect, it } from "vitest";
import { tables, sampleRecords, validateRecord, quiz } from "../src/class002";

describe("Class002 fictional practice", () => {
  it("accepts both customer and bill samples, including optional blank email", () => {
    for (const [i, table] of tables.entries())
      for (const row of sampleRecords[i])
        expect(validateRecord(table.fields, row)).toEqual(
          table.fields.map(() => ""),
        );
    expect(sampleRecords[0][0][1]).toBe("000721");
  });
  it("rejects missing required fields, invalid dates, negative or fractional units and invalid payment status", () => {
    expect(
      validateRecord(tables[0].fields, ["", "000721", "123", "", "street"])[0],
    ).toBe("Required");
    const row = [...sampleRecords[1][0]];
    row[1] = "2026-02-30";
    row[4] = "-3";
    row[5] = "1.234";
    row[7] = "Unknown";
    const errs = validateRecord(tables[1].fields, row);
    expect([errs[1], errs[4], errs[5], errs[7]].every(Boolean)).toBe(true);
    row[4] = "1.5";
    expect(validateRecord(tables[1].fields, row)[4]).toBeTruthy();
  });
  it("provides six answerable knowledge checks", () => {
    expect(quiz).toHaveLength(6);
    expect(quiz.every((q) => Boolean(q.options[q.answer]))).toBe(true);
  });
});
