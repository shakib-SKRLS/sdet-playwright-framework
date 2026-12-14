# AI-Assisted Testing in This Project

The SDET role increasingly expects engineers to use generative AI tools to
raise productivity — generating test-case ideas, drafting code, and helping
with documentation. This project was built that way, with a strict rule:
**AI drafts, a human verifies.** Nothing in this repo was merged on trust.

## Where AI helped

- **Test-case generation:** brainstorming the case matrix — valid/invalid/
  locked-out logins, empty-field validation, cart badge transitions,
  sorting verification, checkout totals, API CRUD + 404 + response-time
  cases — including edge cases like the deliberately slow
  `performance_glitch_user` and the glitchy `problem_user`.
- **Page object drafting:** first drafts of the Page Object Model classes,
  fixtures, and the typed API client, which were then reviewed for locator
  strategy (`data-test` attributes over CSS/XPath) and encapsulation.
- **Documentation:** structure and first drafts of the README, test plan,
  and bug-report sample.

## The human verification step

Every AI-drafted artefact was checked before it counted as done:

1. **Every test was executed** against the real target applications
   (SauceDemo UI, JSONPlaceholder API) and iterated on until the suite was
   green — 28/28 passing. Assertions that did not match real behaviour
   were fixed to match reality, not weakened or skipped.
2. **Claims were verified, not assumed.** Example: the sample bug report
   states `problem_user` sees a placeholder image for all six products.
   That was confirmed by capturing the actual image `src` attributes for
   both `problem_user` and `standard_user` before writing it up.
3. **Type safety was checked** with `tsc --noEmit` under `strict` mode.
4. **Numbers in the README** (test counts per file, coverage table) come
   from the actual test run output, not from estimates.

## What AI is not used for

- Deciding what "correct" behaviour is — that comes from the application's
  actual behaviour and the test plan's scope.
- Signing off quality. A green suite that a human has not read is not
  evidence of anything; the review step is the point.
