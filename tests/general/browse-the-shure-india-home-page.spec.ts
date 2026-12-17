import { test, expect } from '@support/fixtures';
import env from '@support/env';

test('Load homepage and verify core home controls are visible', { tag: ["@smoke","@functional","@regression","@P0","@case-b86a7760-05ea-48fc-a5c0-2ffede73adec","@req-2d9540d6-be02-459d-8e80-2a6e8b6840ff"] }, async ({ page, homePage }) => {
  await test.step('Navigate to URL — Open Shure India homepage', async () => {
    await page.goto('https://www.shure.com/en-IN');
  });
  await test.step('Assert visible — Shure logo', async () => {
    await homePage.expectLogoVisible();
  });
  await test.step('Assert visible — Cookie banner trigger or banner container', async () => {
    await homePage.expectCookiebotByUsercentricsVisible();
  });
  await test.step('Assert visible — Products top navigation', async () => {
    await homePage.expectProductsVisible();
  });
  await test.step('Assert visible — Discover top navigation', async () => {
    await homePage.expectDiscoverVisible();
  });
  await test.step('Assert visible — Support top navigation', async () => {
    await homePage.expectSupportVisible();
  });
  await test.step('Assert visible — Search field', async () => {
    await homePage.expectSearchVisible();
  });
  await test.step('Assert visible — Homepage hero content', async () => {
    await homePage.expectTurnTheTableVisible();
  });
  await test.step('Assert visible — Featured Products section', async () => {
    await homePage.expectFeaturedProductsVisible();
  });
  await test.step('Assert visible — Shure Insights section', async () => {
    await homePage.expectShureInsightsVisible();
  });
});

test('Accept cookies and continue browsing homepage', { tag: ["@smoke","@functional","@e2e","@regression","@P0","@case-8fedb10a-cb36-4136-bb2d-02ab052ee183","@req-2d9540d6-be02-459d-8e80-2a6e8b6840ff"] }, async ({ page, homePage }) => {
  await test.step('Navigate to URL — Open Shure India homepage', async () => {
    await page.goto('https://www.shure.com/en-IN');
  });
  await test.step('Assert visible — Cookie accept button', async () => {
    await homePage.expectAcceptVisible();
  });
  await test.step('Click — Accept cookies', async () => {
    await homePage.clickAccept();
  });
  await test.step('Wait (timeout) — Wait for cookie banner to update', async () => {
    await page.waitForTimeout(1000);
  });
  await test.step('Assert visible — Products top navigation remains available', async () => {
    await homePage.expectProductsVisible();
  });
  await test.step('Assert visible — Homepage hero content remains available', async () => {
    await homePage.expectTurnTheTableVisible();
  });
});

test('Continue without accepting cookies and continue browsing homepage', { tag: ["@functional","@e2e","@regression","@P1","@case-33eed70b-8b43-4d7f-9a94-38494463ac8a","@req-2d9540d6-be02-459d-8e80-2a6e8b6840ff"] }, async ({ page, homePage }) => {
  await test.step('Navigate to URL — Open Shure India homepage', async () => {
    await page.goto('https://www.shure.com/en-IN');
  });
  await test.step('Assert visible — Continue without accepting button', async () => {
    await homePage.expectContinueWithoutAcceptingVisible();
  });
  await test.step('Click — Continue without accepting cookies', async () => {
    await homePage.clickContinueWithoutAccepting();
  });
  await test.step('Wait (timeout) — Wait for cookie banner to update', async () => {
    await page.waitForTimeout(1000);
  });
  await test.step('Assert visible — Search field remains available', async () => {
    await homePage.expectSearchVisible();
  });
  await test.step('Assert visible — Featured Products section remains available', async () => {
    await homePage.expectFeaturedProductsVisible();
  });
});

test('Open cookie details and verify informational tabs and policy link', { tag: ["@functional","@regression","@P1","@case-bc893aed-4c4d-42d6-a07b-141b6be4122f","@req-2d9540d6-be02-459d-8e80-2a6e8b6840ff"] }, async ({ page, homePage }) => {
  await test.step('Navigate to URL — Open Shure India homepage', async () => {
    await page.goto('https://www.shure.com/en-IN');
  });
  await test.step('Assert visible — Cookie details button', async () => {
    await homePage.expectDetailsVisible();
  });
  await test.step('Click — Open cookie details', async () => {
    await homePage.clickDetails();
  });
  await test.step('Assert visible — Cookie consent tab', async () => {
    await homePage.expectConsentVisible();
  });
  await test.step('Assert visible — Cookie about tab', async () => {
    await homePage.expectAboutVisible();
  });
  await test.step('Assert visible — Cookie privacy policy link', async () => {
    await homePage.expectPrivacyPolicyVisible();
  });
});
