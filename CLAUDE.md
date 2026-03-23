# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React-based e-commerce application built with Material-UI (MUI), React Router, and Context API for state management. The app showcases products with a shopping cart feature and includes Storybook for component documentation.

## Development Commands

**Start development server:**
```bash
npm start
```
Runs on http://localhost:3000

**Run tests:**
```bash
npm test                    # Interactive watch mode
npm test -- --coverage      # With coverage report
```

**Linting:**
```bash
npm run lint                # Check for issues
npm run lint:fix            # Auto-fix issues
```

**Storybook:**
```bash
npm run storybook           # Dev server on http://localhost:6006
npm run build-storybook     # Build static Storybook
```

**Build for production:**
```bash
npm run build
```

## Architecture

### Application Structure

- **App.js**: Main application with route definitions (/, /home, /products, /cart)
- **index.js**: Entry point with BrowserRouter wrapper

### State Management

The application uses React Context API for cart state:
- **CartContext** (src/context/CartContext.js): Provides cart operations throughout the app
  - Use the `useCart()` hook to access cart state and methods
  - Available methods: `addToCart`, `removeFromCart`, `increaseQty`, `decreaseQty`, `clearCart`
  - Computed values: `cartItems`, `cartCount`, `cartTotal`
  - All components that need cart functionality must be wrapped in `<CartProvider>`

### Component Organization

Components are organized by feature in `src/components/`:
- **appbar/**: Navigation bar with cart icon and actions
- **banner/**: Homepage hero/banner section
- **products/**: Product listing and individual product components
- **cart/**: Shopping cart page and functionality
- **promotions/**: Promotional content displays

Each component directory contains its implementation and may have an index.js barrel export.

### Theming

Custom MUI theme defined in `src/styles/theme/index.js`:
- Export `Colors` object for consistent color values across the app
- Theme customizations are organized by component in `src/styles/theme/[component]/`
- Use `Colors` constants instead of hardcoded color values

### Routing

React Router v7 handles navigation:
- `/` and `/home`: HomePage with banner, promotions, and featured products
- `/products`: ProductsPage with full product catalog
- `/cart`: CartPage for checkout

### Data

- **src/data/**: Contains product data and other static content
- Product information is stored here and imported as needed

### Animation

Animation utilities are in `src/animation/` for consistent motion design across components.

## Styling Guidelines

### Color Management (CRITICAL)

**Always use colors from `src/styles/theme/index.js`:**
- Import the `Colors` object: `import { Colors } from "src/styles/theme"`
- Reference colors via `Colors.primary`, `Colors.dove_gray`, etc.
- **NEVER hardcode color values** (e.g., `#1976d2`) directly in components
- When introducing a new color, **add it to the `Colors` object first**, then reference it
- This ensures consistent theming and makes global color changes easy

### Other Styling Conventions

- Use Material-UI's `sx` prop for component-specific styling
- Component-specific theme overrides go in `src/styles/theme/[component]/`
- The theme disables ripple effects on IconButtons by default

## Testing

- Tests use React Testing Library and Jest
- Test files use `.test.js` extension
- Setup file: `src/setupTests.js`

## Storybook

- Stories are located in `src/stories/`
- Storybook is configured with accessibility addon (@storybook/addon-a11y)
- Create stories for new reusable components

## Git Conventions

**Commit messages:**
- Do NOT include "Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>" in commit messages
- Write clear, descriptive commit messages that explain what changed and why
