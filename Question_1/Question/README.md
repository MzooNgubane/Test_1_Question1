Component Design & Data Flow

The app is structured into reusable components with a clear hierarchy:

App: Root component. Sets up routing/navigation between ProductList and ProductDetail.

ProductList: Fetches product data from the FakeStore API using useEffect + useState. Holds the main state (products, loading, error). Renders a list of ProductCard components.

ProductCard: Stateless. Receives product info (title, image, price) as props from ProductList and displays it. Handles navigation when clicked to show product details.

ProductDetail: Fetches details of a single product using the product id (from navigation params). Displays full information such as image, title, description, category, rating, and price.

Data Flow

ProductList manages state (products) and fetches from API.

Each product is passed as props to ProductCard.

When a ProductCard is clicked, navigation passes the product id to ProductDetail.

ProductDetail uses the id to fetch detailed product data and renders it.

This ensures state is managed only at the level where it’s needed:

ProductList = holds product list state.

ProductCard = stateless, uses props.

ProductDetail = manages its own state for a single product.



























# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
