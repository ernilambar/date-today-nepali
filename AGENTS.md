# AGENTS.md

Guidance for AI coding agents working in this repository. Follow it together with the existing config files.

## Overview

Date Today Nepali is a WordPress plugin that converts the current date to Bikram Sambat (Nepali date) and displays it through a block and a widget. PHP 7.4+ code lives under the `DateTodayNepali` namespace (`app/`), while the block editor UI is React in `src/`, built with `@wordpress/scripts`.

## Setup

Requirements: Node.js ^24.15.0 || >=26.0.0, pnpm 11, PHP >= 7.4, Composer.

```sh
pnpm install
composer install
```

No environment variables are needed (`.env.example` is empty). `node_modules/`, `vendor/`, `build/`, and `deploy/` are gitignored.

## Commands

Run from the repository root.

```sh
# Build JS/block assets into build/
pnpm run build

# Build in watch mode
pnpm run dev

# Lint PHP (parallel-lint + PHPCS)
composer run lint

# Lint JavaScript
pnpm run lint:js

# Format supported files (JS, JSON, Markdown) with Prettier
pnpm run format

# Format PHP with PHPCBF
composer run format

# Test
# No test suite is configured in this repository.

# Typecheck
# No typechecker is configured in this repository.
```

## Versioning

Always bump versions with `pnpm run version` (`easy-replace-in-files`), which copies `version` from `package.json` into every versioned file. Never edit those strings by hand.

1. Set the new version in `package.json` (or run `pnpm version <x.y.z> --no-git-tag-version`).
2. Run `pnpm run version`. It updates `readme.txt` (`Stable tag`), the plugin header and `DATE_TODAY_NEPALI_VERSION` constant in `date-today-nepali.php`, and `src/block.json`.
3. Add the changelog entry in `readme.txt` and run `pnpm run pot` to refresh the template's `Project-Id-Version`.

## Conventions

- PHP is PSR-4: `DateTodayNepali\` maps to `app/` (see `composer.json`). Group classes by feature (`Core`, `Admin`, `Blocks`, `Widgets`, `Common`) and register every service in `Init::get_services()`; classes with a `register()` method are initialized automatically.
- Import PHP classes, functions, and constants with `use` statements: no grouped use, no leading backslash, alphabetically sorted.
- Keep compatibility with PHP 7.4 and WordPress 6.3; do not use newer language or API features without a fallback.
- Use the `date-today-nepali` text domain for all translatable strings.
- Style: tabs, UTF-8, LF line endings, final newline (`.editorconfig`); short array syntax `[]` in PHP.
- Prettier uses the shared `@wordpress/prettier-config` via the `prettier` field in `package.json`; do not add a Prettier rc file. `.prettierignore` skips YAML, lockfiles, minified files, dot-directories, and generated folders (`build/`, `vendor/`, `node_modules/`, `deploy/`, `dist/`).
- Edit sources only: `src/` for JS and `app/` for PHP. Never edit generated or ignored folders (`build/`, `vendor/`, `node_modules/`, `deploy/`).

## Quality gate

Run this exact sequence before declaring a task complete. Every command MUST exit with code 0.

```sh
pnpm run format
composer validate
composer run lint
pnpm run lint:js
pnpm run build
```
