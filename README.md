# Modern React Shopping Cart

A fully functional, responsive Shopping Cart application built with React, showcasing modern state management, styling patterns, and testing practices.

## 🚀 Features

-   **Dynamic Store**: Fetches real-time product data from the [Fake Store API](https://fakestoreapi.com/).
-   **Shopping Cart**: Full CRUD operations (Add, Remove, Update Quantity) managed via `Context API`.
-   **Data Persistence**: Cart items are saved to `localStorage` so you never lose your shopping list.
-   **Modern Design**: Built with a custom Design System using CSS Variables for consistent theming (Indigo & Slate palette).
-   **Responsive**: Fully responsive grid and flexbox layouts optimized for mobile and desktop.
-   **Routing**: Client-side routing with `react-router-dom` for a seamless single-page application experience.

## 🛠️ Tech Stack

-   **Core**: [React](https://react.dev/), [Vite](https://vitejs.dev/)
-   **Styling**: Vanilla CSS, CSS Modules (`*.module.css`), CSS Variables
-   **Routing**: React Router DOM
-   **Testing**: [Vitest](https://vitest.dev/), React Testing Library
-   **API**: Fake Store API

## 📦 Project Structure

```bash
src/
├── app/
│   ├── context/       # Global State (CartContext)
│   ├── layout/        # Root Layout (Navbar, Footer)
│   ├── App.jsx        # App Entry Point & Providers
│   └── routes.jsx     # Route Definitions
├── components/        # Reusable UI Components
│   ├── ProductCard/   # Product Display Component
│   └── NavBar.jsx     # Navigation Bar
├── pages/             # Page Views
│   ├── Home/          # Landing Page
│   ├── Store/         # Product Listing (API Fetch)
│   └── Cart/          # Cart Management
└── shared/
    └── styles/        # Global Styles & Design System (globals.css)
```

## ⚡ Getting Started

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/shopping-cart.git
    cd shopping-cart
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Run the development server**
    ```bash
    npm run dev
    ```
    Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

## 🧪 Running Tests

This project includes a comprehensive test suite covering Unit and Integration tests.

```bash
# Run tests once
npm test

# Run tests in watch mode
npm test -- --watch
```

## 🎨 Design System

The application uses a semantic CSS variable system defined in `src/shared/styles/globals.css`.

-   **Primary Color**: Indigo (`#6366f1`)
-   **Neutral Color**: Slate (`#0f172a`)
-   **Typography**: Inter / System UI

## 📝 License

This project is open source and available under the [MIT License](LICENSE).
