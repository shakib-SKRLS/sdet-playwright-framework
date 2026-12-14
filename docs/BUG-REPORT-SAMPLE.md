# Sample Bug Report

> This is a real, verified behaviour of the SauceDemo demo application,
> written up in the format I would use in a defect tracker (Jira-style).
> SauceDemo ships `problem_user` deliberately to surface UI glitches;
> the point of this sample is the reporting format and the evidence.

---

**Title:** [Inventory] All product images show the same placeholder (sl-404)
image for `problem_user`

**Severity:** Major — product imagery is wrong for every item, which would
block purchase decisions in a real store.
**Priority:** High

**Environment:**

- URL: https://www.saucedemo.com/inventory.html
- Browser: Chromium (Playwright, Desktop Chrome profile)
- Account: `problem_user` / `secret_sauce`
- Date observed: 14 Dec 2026

**Steps to reproduce:**

1. Open https://www.saucedemo.com
2. Log in as `problem_user` with password `secret_sauce`.
3. Observe the product images on the inventory page.

**Expected result:** Each product shows its own image (backpack, bike light,
bolt t-shirt, fleece jacket, onesie, red t-shirt) — as it does for
`standard_user`.

**Actual result:** All six products show the identical placeholder image
`/assets/sl-404-Cq1a9k9X.jpg`. Verified programmatically: the six
`.inventory_item_img img` `src` attributes are all the sl-404 asset for
`problem_user`, versus six distinct product images for `standard_user`.

**Evidence:**

- DOM capture of image `src` attributes for both users (see above).
- Screenshot / trace would be attached from the Playwright run
  (`test-results/` retains screenshot, video, and trace on failure).

**Notes:**

- Reproduces 100% of the time for `problem_user`; does not reproduce for
  `standard_user`, `locked_out_user` (cannot log in), or
  `performance_glitch_user`.
- Names, prices, add-to-cart, and checkout are unaffected — the defect is
  limited to product imagery.
