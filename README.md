# Open Food Facts Mobile (React Native)

A feature-based React Native app with Clean Architecture that browses Open Food Facts data. Built with Expo, React Navigation, and React Query.

## Features
- Product search with debounced queries against Open Food Facts.
- Advanced filters and sorting: Nutri-Score (A–E), brand/category text filters, diet (vegan/vegetarian), sort by relevance/name/Nutri-Score.
- Product detail: imagery, brand/quantity, categories, ingredients, Nutri-Score badge, structured nutrition facts.
- Compare view: select two products and see nutrition facts side by side.
- Reactive UI: pull-to-refresh, loading/error/empty states, theme and typography tokens.

## Project structure
- `src/app`: navigation, providers, theming.
- `src/core`: HTTP client, config, errors, shared hooks.
- `src/features/products`: domain (entities/use cases/services), data (datasource/repository), presentation (screens/components/hooks).
- `src/shared`: reusable UI components and styles.

## Requirements
- Node 18+ (tested with Node 25) and npm.
- Expo CLI will be installed on the fly via `npx`.

## Getting started
```bash
npm install
```

### Run on Expo
- Start Metro: `npm start`
- Launch platform: press `i` (iOS simulator), `a` (Android emulator), or open with Expo Go on a device.

### Type check
```bash
npx tsc --noEmit
```

## Notes
- Uses the public, keyless Open Food Facts API (POST `search.pl` with a fallback to `ssl-api.openfoodfacts.org`).
- If searches time out, ensure network access is available to those endpoints; detail fetches use `api/v2/product/{code}`.
