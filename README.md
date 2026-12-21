# SauceDemo AI-Assisted Playwright Framework

A Playwright + TypeScript test automation framework for [saucedemo.com](https://www.saucedemo.com), built with the Page Object Model and Playwright fixtures. Claude Code is integrated through `CLAUDE.md`.

## What is in it

- Page Object Model (`pages/`)
- Custom fixtures (`fixtures/`)
- Test data kept separate from tests (`test-data/`)
- Login tests: standard user logs in, locked-out user sees an error (`tests/`)
- Runs on Chromium and WebKit
- GitHub Actions workflow (`.github/workflows/`)

## Setup

```
npm install
npx playwright install
```

## Run the tests

```
npx playwright test
```

Open the last HTML report:

```

npx playwright show-report
```

## Related

Its code was reviewed by [Sherlock QA](https://github.com/pnm18/sherlock-qa), an AI agent I built that reviews Playwright tests and triages failures.