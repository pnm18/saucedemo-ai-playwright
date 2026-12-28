# SauceDemo Playwright project rules

- Use Page Object Model: page classes live in `pages/`, tests live in `tests/` only.
- Use the fixtures in `fixtures/base.ts` and import `test` and `expect` from there.
- Keep usernames and passwords in `test-data/users.ts`, never inside tests.
- Prefer getByRole locators first, then getByLabel or getByText. Avoid getByPlaceholder and CSS ids.
- Always `await` Playwright actions. Never use fixed waits like `waitForTimeout`.
## Exception
Password fields have no ARIA role, so getByPlaceholder is allowed there.