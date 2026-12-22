import { expect, test } from "@playwright/test";

test("Class002 schema, publishing, required fields, sample ID and quiz", async ({
  page,
}) => {
  await page.goto("/courses?lesson=class002");
  const lesson = page.getByRole("region", { name: "Class 002 Part 1" });
  await expect(
    lesson.getByRole("heading", {
      name: "Build an electricity billing system",
    }),
  ).toBeVisible();
  await expect(
    lesson.getByRole("button", { name: "Publish form" }),
  ).toBeDisabled();
  await lesson.getByRole("button", { name: "Load suggested schema" }).click();
  await lesson.getByRole("button", { name: "Save schema" }).click();
  await lesson.getByRole("button", { name: "Add all to form" }).click();
  await lesson.getByRole("button", { name: "Publish form" }).click();
  await lesson.getByRole("button", { name: "Save example record" }).click();
  await expect(lesson.getByRole("alert").first()).toHaveText("Required");
  await lesson.getByRole("button", { name: "Load sample 1" }).click();
  await expect(
    lesson.getByLabel("Customer Service Number *", { exact: true }),
  ).toHaveValue("000721");
  await lesson.getByRole("button", { name: "Save example record" }).click();
  await expect(
    lesson.getByText("1 sample records saved (session only)."),
  ).toBeVisible();
  await lesson.getByLabel("Practice table").selectOption("1");
  await expect(
    lesson.getByRole("button", { name: "Publish form" }),
  ).toBeDisabled();
  for (const [i, answer] of [1, 2, 0, 1, 2, 0].entries())
    await lesson
      .locator('input[name="question-' + i + '"]')
      .nth(answer)
      .check();
  await lesson.getByRole("button", { name: "Check answers" }).click();
  await expect(lesson.getByText("Score: 6 / 6")).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    390,
  );
});
