const { test, expect } = require("@playwright/test");
const AxeBuilder = require("@axe-core/playwright").default;

const routes = ["/", "/research/", "/publications/", "/policy/", "/teaching/", "/cv/"];

test("analytics sends the referrer only after opt-in and stops after withdrawal", async ({ page }) => {
  const tracker = "https://gc.zgo.at/count.v5.js";
  const endpoint = "https://jorgezavala.goatcounter.com/count";
  const requests = [];
  page.on("request", (request) => {
    if (request.url() === tracker || request.url().startsWith(endpoint)) requests.push(request.url());
  });
  // Exercise the visitor path, while intercepting all synthetic counts.
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "webdriver", { get: () => false });
    window.goatcounter = { allow_local: true };
  });
  await page.route(`${endpoint}**`, (route) => route.fulfill({ status: 202 }));
  await page.goto("/");
  const reject = page.getByRole("button", { name: "Reject all", exact: true });
  await expect(reject).toBeVisible();
  await expect(page.locator(`script[data-goatcounter="${endpoint}"]`)).toHaveCount(1);
  expect(requests).toEqual([]);
  await reject.click();
  await page.goto("/privacy/", { referer: "https://example.org/" });
  expect(requests).toEqual([]);
  const preferences = page.getByRole("button", { name: "Analytics preferences" });
  await preferences.click();
  const scriptResponse = page.waitForResponse(tracker);
  const count = page.waitForRequest((request) => request.url().startsWith(`${endpoint}?`));
  await page.getByRole("button", { name: "Accept all", exact: true }).click();
  expect((await scriptResponse).ok()).toBe(true);
  const visit = new URL((await count).url());
  expect(visit.searchParams.get("p")).toBe("/privacy/");
  expect(visit.searchParams.get("r")).toBe("https://example.org/");
  await preferences.click();
  await reject.click();
  await page.goto("/cv/");
  expect(requests).toEqual([tracker, visit.href]);
});

for (const route of routes) {
  test(`${route} is accessible and responsive`, async ({ page }, testInfo) => {
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    const response = await page.goto(route);
    expect(response.status()).toBe(200);
    if (route === "/") {
      await expect(page).toHaveTitle("Jorge E. Zavala | Political Economy & Development");
      await expect(page.locator('head meta[name="description"]')).toHaveAttribute(
        "content",
        "Jorge E. Zavala is a doctoral researcher at Humboldt-Universität zu Berlin and a WZB Berlin Social Science Center research fellow studying conflict, transitional justice, and development."
      );
      await expect(page.getByRole("link", { name: "WZB email (primary)", exact: true })).toHaveAttribute("href", "mailto:jorge.zavala@wzb.eu");
      await expect(page.getByRole("link", { name: "HU student email", exact: true })).toHaveAttribute(
        "href",
        "mailto:jorge.zavala@student.hu-berlin.de"
      );
      const portrait = page.locator(".hero__portrait img");
      await expect(portrait).toHaveJSProperty("complete", true);
      expect(await portrait.evaluate((img) => img.naturalWidth)).toBeGreaterThan(0);
      expect(await portrait.evaluate((img) => img.currentSrc)).toMatch(/jorge-zavala-profile-(480|800|1400)\.webp$/);
    }
    await expect(page.locator('link[rel="stylesheet"][href*="/assets/css/main.css"]')).toHaveCount(1);
    await page.evaluate(() => document.fonts.ready);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    await testInfo.attach("accessibility-results", { body: JSON.stringify(results, null, 2), contentType: "application/json" });
    expect(results.violations).toEqual([]);
    expect(errors).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
    await page.keyboard.press("Tab");
    expect(await page.evaluate(() => getComputedStyle(document.activeElement).outlineStyle)).not.toBe("none");
    await page.screenshot({
      path: `output/playwright/${testInfo.project.name}-${route.replaceAll("/", "") || "home"}.png`,
      fullPage: true,
      scale: "css",
    });
    if (process.env.CHECK_SCREENSHOTS || ["all", "changed"].includes(testInfo.config.updateSnapshots))
      await expect(page).toHaveScreenshot(`${route.replaceAll("/", "") || "home"}.png`, { fullPage: true, scale: "css", maxDiffPixelRatio: 0.01 });
  });
}

test("CV content and downloads have one authoritative source", async ({ page, request }) => {
  await page.goto("/cv/");
  await expect(page.getByRole("link", { name: "jorge.zavala@wzb.eu", exact: true })).toHaveAttribute("href", "mailto:jorge.zavala@wzb.eu");
  await expect(page.getByRole("link", { name: "jorge.zavala@student.hu-berlin.de", exact: true })).toHaveAttribute(
    "href",
    "mailto:jorge.zavala@student.hu-berlin.de"
  );
  await expect(page.locator("body")).toContainText("Alexandra Scacco");
  await expect(page.locator("body")).toContainText("Identifying High-Risk Provinces for Violent Extremism in Burkina Faso Using Machine Learning");
  const sections = await page.locator(".cv-section").evaluateAll((nodes) =>
    nodes.map((node) => ({
      name: node.id,
      content: node.textContent.replace(node.querySelector(".cv-section__header").textContent, "").trim(),
    }))
  );
  expect(sections.length).toBeGreaterThan(0);
  for (const section of sections) expect(section.content.length, `${section.name} must not be empty`).toBeGreaterThan(0);
  const downloads = [];
  for (const [label, filename] of [
    ["Download Academic CV (PDF)", "Jorge_Zavala_Academic_CV.pdf"],
    ["Download Professional CV (PDF)", "Jorge_Zavala_CV.pdf"],
  ]) {
    const link = page.getByRole("link", { name: label, exact: true });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("download", "");
    const href = await link.getAttribute("href");
    expect(new URL(href, page.url()).pathname).toBe(`/assets/pdf/${filename}`);
    const pdf = await request.get(href);
    expect(pdf.status()).toBe(200);
    const bytes = await pdf.body();
    expect(bytes.subarray(0, 5).toString()).toBe("%PDF-");
    downloads.push(bytes);
  }
  expect(downloads[0].equals(downloads[1])).toBe(false);
});

test("the new work in progress is listed once with consistent public metadata", async ({ page }) => {
  const title = "Evaluating Coercive Governments Abroad: Threat, Performance, and Electoral Democracy";
  for (const route of ["/", "/research/", "/publications/", "/cv/"]) {
    await page.goto(route);
    const heading = page.getByRole("heading", { name: title });
    await expect(heading).toHaveCount(1);
    const project = heading.locator("xpath=ancestor::article[1]");
    await expect(project).toContainText("With Daniel Kuhlen and Giovanna Lapresa");
    await expect(project).toContainText(/working title/i);
    await expect(project).toContainText("Work in progress");
    await expect(project.locator('a[href*=".pdf"], a[href*="doi.org"]')).toHaveCount(0);
  }
});

test("Harris custom-program teaching keeps the three-course appointment and historical roles distinct", async ({ page }) => {
  for (const route of ["/teaching/", "/cv/"]) {
    await page.goto(route);
    const appointment = route === "/teaching/" ? page.locator("#uchicago-gdp7") : page.locator("#teaching .cv-entry").filter({ hasText: "DSC GDP7" });
    await expect(appointment).toHaveCount(1);
    for (const text of [
      "Advanced Policy Evaluation",
      "Policy Analysis",
      "Economic Modeling and Forecasting",
      "Sheng-Hao Lo",
      "October–November 2026",
      "Remote",
      "non-degree professional training",
      "Saudi Arabia",
    ]) {
      await expect(appointment).toContainText(text, { ignoreCase: true });
    }
    const previousAppointment =
      route === "/teaching/" ? page.locator("#uchicago-gdp6") : page.locator("#teaching .cv-entry").filter({ hasText: "DSC GDP6" });
    await expect(previousAppointment).toHaveCount(1);
    await expect(previousAppointment).toContainText("November 2025");
    await expect(previousAppointment).toContainText("Mastering Public Policy Practices");
    for (const text of ["Statistics I", "Statistics II", "Math and Coding Camp", "Economics for Public Policy", "Econometrics I"]) {
      await expect(page.locator("body")).toContainText(text);
    }
  }
  await page.goto("/");
  await expect(page.locator(".appointments")).toContainText("University of Chicago, Harris School of Public Policy");
  await expect(page.locator(".appointments")).toContainText("Hertie School");
});

test("Peru research additions keep ongoing research and database development separate from dissertation papers", async ({ page }) => {
  const reparations = "Zavala, Jorge (2026). Political Economy of Collective Reparations in Peru";
  const database = "Zavala, Jorge (2026). Social Conflict and State Response in Peru: A Relational Database";
  await page.goto("/");
  const homeProjects = page.locator("#potential-dissertation-chapters");
  await expect(homeProjects.locator("article")).toHaveCount(2);
  await expect(homeProjects).toContainText("core parts of my PhD dissertation agenda");
  await expect(homeProjects.getByRole("heading", { name: "Potential book chapters", exact: true })).toHaveCount(1);
  await expect(page.locator(".work-card--featured h3")).toHaveText("Are Collective Reparations Transitional or Transformational?");
  for (const card of await page
    .locator(".work-list .work-card")
    .all()
    .then((cards) => cards.slice(0, 3))) {
    await expect(card.locator(".work-card__meta")).toContainText("Dissertation chapter");
  }
  expect(await page.locator(".work-list").evaluate((list) => list.parentElement.nextElementSibling.id)).toBe("potential-dissertation-chapters");
  for (const [title, anchor] of [
    [reparations, "political-economy-reparations"],
    [database, "peru-social-conflict-database"],
  ]) {
    const card = homeProjects.getByRole("heading", { name: title, exact: true }).locator("xpath=ancestor::article[1]");
    await expect(card.getByRole("heading", { name: title, exact: true })).toHaveCount(1);
    await expect(card).not.toContainText(/sole[- ]author/i);
    await card.getByRole("link", { name: "Project overview" }).click();
    await expect(page).toHaveURL(new RegExp(`/research/#${anchor}$`));
    await expect(page.locator(`#${anchor}`)).toBeInViewport();
    await page.goto("/");
  }
  await page.goto("/research/");
  await expect(page.locator(".research-paper")).toHaveCount(3);
  const allocation = page.locator("#political-economy-reparations");
  await expect(allocation.getByRole("heading", { name: reparations, exact: true })).toHaveCount(1);
  await expect(allocation).toContainText("Work in progress");
  await expect(allocation).toContainText("reported transfers, expenditure, and project implementation");
  await expect(allocation.locator("a")).toHaveCount(0);
  await expect(allocation.locator(".byline")).toHaveCount(0);
  await expect(allocation).toContainText("Potential dissertation book chapter");
  const infrastructure = page.locator("#peru-social-conflict-database");
  await expect(infrastructure.getByRole("heading", { name: database, exact: true })).toHaveCount(1);
  await expect(infrastructure).toContainText("Database in development · 2026–present");
  await expect(infrastructure).toContainText("designed to connect reported conflict cases over time");
  await expect(infrastructure).toContainText("Defensoría del Pueblo");
  await expect(infrastructure.getByRole("link", { name: "Development repository" })).toHaveAttribute(
    "href",
    "https://github.com/Jorge-Zavala-D/peru-conflict-data"
  );
  await expect(infrastructure.locator('a[href*=".pdf"], a[href*="doi.org"], a[download]')).toHaveCount(0);
  await expect(infrastructure.locator(".byline")).toHaveCount(0);
  await expect(infrastructure).toContainText("Potential dissertation book chapter");
  await page.goto("/publications/");
  const listing = page.getByRole("heading", { name: reparations, exact: true }).locator("xpath=ancestor::article[1]");
  await expect(listing).toContainText("Work in progress");
  await expect(listing).not.toContainText(/sole[- ]author/i);
  await expect(listing).toContainText("Potential dissertation book chapter");
  await listing.getByRole("link", { name: "Project overview" }).click();
  await expect(page).toHaveURL(/\/research\/#political-economy-reparations$/);
  await expect(allocation).toBeInViewport();
  await page.goto("/cv/");
  const projects = page.locator("#current-research-projects");
  await expect(projects.locator(".cv-entry")).toHaveCount(6);
  await expect(projects.locator(".cv-section__header")).toContainText("6 entries");
  for (const title of [reparations, database]) {
    const project = projects.getByRole("heading", { name: title, exact: true }).locator("xpath=ancestor::article[1]");
    await expect(project).toHaveCount(1);
    await expect(project.locator(".cv-entry__authors")).toHaveCount(0);
    await expect(project).toContainText("Potential dissertation book chapter");
  }
  await expect(projects.locator(".cv-entry").filter({ hasText: database })).toContainText("2026–present");
  await expect(projects.locator(".cv-entry").filter({ hasText: database })).toContainText("in development");
  const publications = page.locator("#publications-and-work-in-progress");
  await expect(publications.getByRole("heading", { name: reparations, exact: true })).toHaveCount(1);
  const cvListing = publications.getByRole("heading", { name: reparations, exact: true }).locator("xpath=ancestor::article[1]");
  await expect(cvListing.locator(".cv-entry__authors")).toHaveCount(0);
  await expect(cvListing).toContainText("Potential dissertation book chapter");
  await expect(publications.getByRole("heading", { name: database, exact: true })).toHaveCount(0);
});

test("development files are not published", async ({ request }) => {
  for (const path of [
    "/scripts/sync-cv.ps1",
    "/bin/configure-apt-mirror",
    "/test/style_contract.js",
    "/AGENTS.md",
    "/CLAUDE.md",
    "/requirements.txt",
    "/assets/rendercv/rendercv_output/Albert_Einstein_CV.pdf",
  ]) {
    expect((await request.get(path)).status(), path).toBe(404);
  }
});

test("all internal page links and downloads resolve", async ({ page, request, baseURL }) => {
  const links = new Set();
  for (const route of routes) {
    await page.goto(route);
    for (const href of await page.locator("a[href]").evaluateAll((nodes) => nodes.map((node) => node.href))) {
      const url = new URL(href);
      if (url.origin === new URL(baseURL).origin) {
        url.hash = "";
        links.add(url.href);
      }
    }
  }
  for (const link of links) expect((await request.get(link)).ok(), link).toBe(true);
});

test("external references do not return broken-link responses", async ({ page, request, baseURL }, testInfo) => {
  test.skip(!process.env.CHECK_EXTERNAL_LINKS, "External references are checked against the deployed site.");
  test.setTimeout(180000);
  const links = new Set();
  for (const route of routes) {
    await page.goto(route);
    for (const href of await page.locator("a[href]").evaluateAll((nodes) => nodes.map((node) => node.href))) {
      const url = new URL(href);
      if (["http:", "https:"].includes(url.protocol) && url.origin !== new URL(baseURL).origin) {
        url.hash = "";
        links.add(url.href);
      }
    }
  }
  const results = [];
  for (const url of links) {
    try {
      const response = await request.get(url, { timeout: 15000 });
      const status = response.status();
      results.push({ url, status, manualReview: [401, 403, 405, 429, 999].includes(status) });
    } catch (error) {
      results.push({ url, manualReview: true, reason: error.message });
    }
  }
  await testInfo.attach("external-link-results", { body: JSON.stringify(results, null, 2), contentType: "application/json" });
  for (const result of results.filter((result) => result.status && !result.manualReview)) {
    expect(result.status, result.url).not.toBe(404);
    expect(result.status, result.url).not.toBe(410);
    expect(result.status, result.url).toBeLessThan(500);
  }
});
