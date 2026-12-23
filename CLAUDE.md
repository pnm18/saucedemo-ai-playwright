# SauceDemo Playwright project rules

- Use Page Object Model: page classes live in `pages/`, tests live in `tests/` only.
- Use the fixtures in `fixtures/base.ts` and import `test` and `expect` from there.
- Keep usernames and passwords in `test-data/users.ts`, never inside tests.
- Prefer `data-test` locators (`getByTestId`), then roles. Avoid placeholder text and CSS ids.
- Always `await` Playwright actions. Never use fixed waits like `waitForTimeout`.