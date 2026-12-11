import { expect, test } from "@playwright/test";
import { modules } from "../src/catalog";

test("desktop globe renders, can pause, and opens a technology workspace", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    /Learn. Visualize.*Build. Master./,
  );
  await expect(page.getByText("3D globe", { exact: true })).toBeVisible();
  await expect(page.locator("canvas")).toBeVisible();
  await page.getByRole("button", { name: "Pause globe motion" }).click();
  await expect(
    page.getByRole("button", { name: "Resume globe motion" }),
  ).toBeVisible();
  const dataverse = page.getByRole("button", {
    name: "Dataverse",
    exact: true,
  });
  const initialPosition = await dataverse.evaluate((badge) =>
    badge.style.getPropertyValue("--orbit-x"),
  );
  expect(initialPosition).not.toBe("");
  await dataverse.focus();
  await page.keyboard.press("Enter");
  await expect(dataverse).toHaveAttribute("aria-pressed", "true");
  await expect
    .poll(() =>
      dataverse.evaluate((badge) => badge.style.getPropertyValue("--orbit-x")),
    )
    .not.toBe(initialPosition);
  await page.getByRole("link", { name: "Open Dataverse workspace" }).click();
  await expect(
    page.getByRole("heading", { name: "Visual Learning Lab", exact: true }),
  ).toBeVisible();
  expect(errors).toEqual([]);
});

test("dashboard resumes a shared demo topic and exposes all module destinations", async ({
  page,
}) => {
  await page.goto("/dashboard");
  await expect(page.getByText("Mock data", { exact: true })).toBeVisible();
  await expect(
    page.getByRole("progressbar", { name: "CRM fundamentals" }),
  ).toHaveAttribute("value", "75");
  await page.getByRole("link", { name: "Open sample lesson" }).click();
  await expect(page).toHaveURL(/courses\?topic=retrieve-record$/);
  await page.getByRole("link", { name: "Open practice workspace" }).click();
  await expect(page).toHaveURL(/js-studio\?topic=retrieve-record$/);
  await page.getByRole("link", { name: "Return to RetrieveRecord" }).click();
  await expect(
    page.getByRole("heading", { name: "RetrieveRecord", exact: true }),
  ).toBeVisible();

  await page.keyboard.press("Control+k");
  await expect(
    page.getByRole("dialog", { name: "Find a module" }),
  ).toBeVisible();
  await expect(
    page.getByRole("textbox", { name: "Search modules" }),
  ).toBeFocused();
  await page
    .getByRole("textbox", { name: "Search modules" })
    .fill("knowledge vault");
  await page
    .getByRole("dialog")
    .getByRole("link", { name: "Knowledge Vault" })
    .click();
  await expect(
    page.getByRole("heading", { name: "Knowledge Vault", exact: true }),
  ).toBeVisible();
  const sidebar = page.getByRole("navigation", { name: "Workspace modules" });
  for (const module of modules) {
    await sidebar.getByRole("link", { name: module.name, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(module.path + "$"));
    await expect(
      sidebar.getByRole("link", { name: module.name, exact: true }),
    ).toHaveAttribute("aria-current", "page");
  }
});

test("mobile static explorer, drawer, and persistent theme work without horizontal overflow", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByText("Static globe", { exact: true })).toBeVisible();
  await expect(page.locator("canvas")).toHaveCount(0);
  await page.getByRole("button", { name: "JavaScript", exact: true }).click();
  await page.getByRole("link", { name: "Open JavaScript workspace" }).click();
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page
    .getByRole("dialog", { name: "Workspace navigation" })
    .getByRole("link", { name: "Dashboard", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Your developer journey" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    390,
  );
});

test("desktop keeps navigation usable without WebGL and recovers unknown routes", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      type: string,
      options?: unknown,
    ) {
      return type.startsWith("webgl")
        ? null
        : Reflect.apply(getContext, this, [type, options]);
    } as typeof getContext;
  });
  await page.goto("/");
  await expect(page.getByText("Static globe", { exact: true })).toBeVisible();
  await page.getByRole("link", { name: "Start learning" }).click();
  await expect(
    page.getByRole("heading", { name: "Your developer journey" }),
  ).toBeVisible();
  await page.goto("/unknown");
  await expect(
    page.getByRole("heading", { name: "Page unavailable" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Open dashboard" }).click();
  await expect(page).toHaveURL(/dashboard$/);
});

test("Courses opens on CLASS001 before the intro and keeps the demo reachable", async ({
  page,
}) => {
  await page.goto("/courses");
  const sequence = page.getByRole("region", {
    name: "Batch 27 course sequence",
  });
  await expect(sequence.getByRole("option")).toHaveText([
    "CLASS001 · Demo class Entity and Field Creation",
    "Course Intro, Mandatory to watch",
    "Trial CRM Creation Process",
    "How To Navigate to CRM System Open System",
    "CLASS002 · Entity Creation; Fields Creation; Lookup Fields",
  ]);
  await expect(sequence.getByRole("link", { name: /1:15/ })).toHaveAttribute(
    "href",
    "https://www.youtube.com/watch?v=izSN-J7vtcg&t=75s",
  );
  await expect(sequence.getByRole("link", { name: /5:13/ })).toHaveAttribute(
    "href",
    "https://www.youtube.com/watch?v=izSN-J7vtcg&t=313s",
  );
  await expect(
    sequence.getByText("ASK1000: SSC Marks List Management"),
  ).toBeVisible();
  await expect(sequence.locator('a[href*="google.com"]')).toHaveCount(0);
  await sequence.getByRole("link", { name: /Next entry/ }).click();
  await expect(
    sequence.getByText("Course Intro: Thank You & Best Of Luck", {
      exact: false,
    }),
  ).toBeVisible();
  await sequence.getByRole("combobox").selectOption("trial-crm");
  await expect(sequence.getByText("No recording listed.")).toBeVisible();
  await sequence.getByRole("combobox").selectOption("class002");
  await page.reload();
  await expect(sequence.getByText("ASK1001: PowerBill.xlsx")).toBeVisible();
  await expect(
    sequence.getByText("Class002 (Class002_video1679672029.mp4)"),
  ).toBeVisible();
  await sequence.getByRole("link", { name: /RetrieveRecord/ }).click();
  await expect(
    page.getByRole("heading", { name: "RetrieveRecord", exact: true }),
  ).toBeVisible();
});
