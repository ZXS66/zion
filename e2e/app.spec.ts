import { expect, test } from "@playwright/test";

test("the home route renders the sitemap", async ({ page }) => {
	await page.goto("/");

	await expect(page.getByRole("heading", { name: "Sitemap" })).toBeVisible();
});
