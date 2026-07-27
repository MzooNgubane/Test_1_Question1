# React Router Product Catalog (Vite)

![React](https://img.shields.io/badge/React-19-20232A?logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-DOM-CA4245?logo=reactrouter&logoColor=white)
![REST API](https://img.shields.io/badge/API-FakeStoreAPI-orange)
![License](https://img.shields.io/badge/license-MIT-green)

> Originally built for a university practical assessment ("Test 1, Question 1"). Renamed to describe the actual system: a client-routed product catalog with a home/detail page split, backed by React Router instead of a mobile navigator.

## Executive Summary

The web-app counterpart to the master-detail mobile pattern seen in [react-native-product-catalog-navigation](https://github.com/MzooNgubane/react-native-product-catalog-navigation): a product list page links to individual product detail pages via URL params, using React Router's `BrowserRouter` for client-side routing instead of a native stack navigator.

## Key Architectural Features

- **Client-side routing with URL params** — `/` renders `HomeScreen`; `/product/:id` renders `DetailScreen`, which reads the id via `useParams` and fetches that specific product.
- **Grid-based catalog layout** — `HomeScreen` renders products in a responsive CSS grid with inline "View Details" links.
- **Independent async fetch per route** — each route component fetches its own data, keeping routing and data concerns decoupled.
- **Alternate `ProductList`/`ProductCard` components** are present in the codebase from an earlier iteration but are not wired into the active `App.jsx` routes — kept for reference rather than removed.

## Tech Stack

| Layer | Technology |
|---|---|
| Language | JavaScript (ES6+) / JSX |
| UI Framework | React 19 |
| Routing | React Router DOM (`BrowserRouter`) |
| Build Tool | Vite 7 |
| Data Source | [FakeStoreAPI](https://fakestoreapi.com/) (public REST API) |

## System / Data Flow

```mermaid
flowchart TD
    A["/ route: HomeScreen"] -- GET /products --> B[(FakeStoreAPI)]
    A -- Link to /product/:id --> C["/product/:id route: DetailScreen"]
    C -- GET /products/:id --> B
```

## Project Structure

> Note: this repo originally contained two exam questions. The active Vite project lives at `Question_1/Question/` — `cd` into it before running commands below. The sibling `Question2/` directory was not populated with a submission and is empty.

## Getting Started & Local Setup

**Prerequisites:** Node.js 18+, npm.

1. Install dependencies:
   ```bash
   git clone https://github.com/MzooNgubane/react-router-product-catalog.git
   cd react-router-product-catalog/Question_1/Question
   npm install
   ```
2. Run the dev server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```

## Testing & Validation

No automated test suite is included. Validated via:

```bash
npm run build   # confirmed clean production build (Vite 7, 43 modules transformed)
```

Manual QA: load `/` → confirm product grid loads from FakeStoreAPI → click "View Details" on any card → confirm navigation to `/product/:id` with matching product data.
