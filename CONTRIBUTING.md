# Contributing to Date Today Nepali

Thanks for your interest. This guide covers local setup, the quality gate every change must pass, and how to submit a pull request.

## Requirements

- Node.js `^24.15.0 || >=26.0.0`
- pnpm 11
- PHP >= 7.4
- Composer

## Setup

```sh
git clone https://github.com/ernilambar/date-today-nepali.git
cd date-today-nepali
pnpm install
composer install
```

## Project structure

| Path                    | Purpose                                         |
| ----------------------- | ----------------------------------------------- |
| `app/`                  | PHP sources, PSR-4 `DateTodayNepali\` namespace |
| `src/`                  | React sources for the block editor              |
| `languages/`            | Translation template and `.po` files            |
| `date-today-nepali.php` | Plugin bootstrap                                |

Registers every service in `Init::get_services()`; classes with a `register()` method are initialized automatically.

## Commands

| Command                | Description                         |
| ---------------------- | ----------------------------------- |
| `pnpm run dev`         | Start webpack in watch mode         |
| `pnpm run build`       | Production build into `build/`      |
| `pnpm run lint:js`     | Lint JavaScript                     |
| `pnpm run lint:js:fix` | Lint and auto-fix JavaScript        |
| `pnpm run format`      | Format files with Prettier          |
| `pnpm run pot`         | Regenerate the translation template |
| `composer run lint`    | PHP parallel-lint + PHPCS           |
| `composer run format`  | Auto-fix PHP with PHPCBF            |
| `pnpm run deploy`      | Build and package for release       |

## Conventions

- Edit sources only: `src/` for JavaScript, `app/` for PHP. Never edit `build/`, `vendor/`, `node_modules/`, or `deploy/`.
- PHP is PSR-4: `DateTodayNepali\` maps to `app/`.
- Import PHP classes, functions, and constants with `use` statements: no grouped use, no leading backslash, alphabetically sorted.
- Keep compatibility with PHP 7.4 and WordPress 6.6.
- Use the `date-today-nepali` text domain for all translatable strings.
- Style: tabs, UTF-8, LF line endings, final newline (`.editorconfig`); short array syntax `[]` in PHP.
- Prettier uses `@wordpress/prettier-config` from `package.json`; do not add a Prettier rc file.

## Quality gate

Run this sequence before opening a pull request. Every command must exit with code 0.

```sh
pnpm run format
composer validate
composer run lint
pnpm run lint:js
pnpm run build
```

CI runs `composer validate` + `composer run lint` and the WordPress Plugin Check on each pull request.

## Submitting changes

1. Fork the repository and create a topic branch from `main`.
2. Make your change and add an entry to the `Changelog` section of `readme.txt` when the change is user-visible.
3. Run the quality gate.
4. Open a pull request describing the problem and the approach. Keep commits focused; use concise, imperative commit subjects.

For bugs and feature requests, open an issue or use the [support forum](https://wordpress.org/support/plugin/date-today-nepali/).
