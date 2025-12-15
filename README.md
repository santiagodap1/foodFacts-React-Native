# Open Food Facts Mobile (React Native)

A feature-based React Native app with Clean Architecture that browses Open Food Facts data. Built with Expo, React Navigation, and React Query.

## 📸 Screenshots

- Home

<img height="400" alt="image" src="https://github.com/user-attachments/assets/82c37aed-4274-47a4-8473-7d3fd35739af" />
<img height="400" alt="image" src="https://github.com/user-attachments/assets/fdb70b79-af93-4bda-b56f-a0f65b9a56b9" />



- Details
<img height="400" alt="image" src="https://github.com/user-attachments/assets/d01e7f81-6975-4f2f-b34b-66f06faaff46" />
<img height="400" alt="image" src="https://github.com/user-attachments/assets/05f00c62-9e5e-46fd-93d0-e99e0ecdbdf3" />



- Compare
<img height="400" alt="image" src="https://github.com/user-attachments/assets/cfddbf4b-626b-4a15-9809-bf0051bd71ea" />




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
