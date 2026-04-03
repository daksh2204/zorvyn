# Finance Dashboard

A complete, production-ready Finance Dashboard built to track, analyze, and visualize daily finances. 

## Features

- **Dashboard Overview**: Highly visual summary cards providing an instant snapshot of Total Balance, Income, and Expenses. Includes dynamic Recharts visualisations (Trend Line Chart and Categorical Pie Chart).
- **Transactions Management**: Complete data table supporting real-time search, multi-faceted filtering (Income/Expense), and sorting (by Date or Amount). 
- **Role-Based UI**: A client-side Role Switcher demonstrating conditional UI capabilities. Only "Admin" users can add net-new transactions. "Viewers" operate strictly in read-only mode.
- **Dynamic Insights**: AI-powered dynamic metric calculators parsing your expense patterns to determine the top spending category, income to expense ratios, and the largest historical transaction.
- **Persistent State Management**: Built using Zustand for modular, robust state control. Utilizes middleware to synchronize transaction data, filters, and user roles natively to `localStorage`, allowing state to survive window refreshes seamlessly.
- **Responsive Quality**: Uses Tailwind CSS gradients, glassmorphism, flexible CSS Grids, and proper mobile breakpoints for a high-end application feel across any device.

## Tech Stack

- **React.js (v19)**: The core UI library. Used without TypeScript as per constraints.
- **Tailwind CSS**: Core styling engine leveraging `@tailwindcss/vite` integration for rapid utility-class application, clean layouts, and pseudo-class styling (hovers, responsive states).
- **Zustand**: Fast and scalable state management for React outperforming standard Context solutions for large unbatched renders.
- **Recharts**: D3-based charting platform building composable, declarative charts.
- **Lucide-React**: SVG Icon system.

## Setup Instructions

1. Ensure you have Node.js installed.
2. Navigate to the project directory.
3. Install the required dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## Development Approach

The architecture enforces a strict decoupling of business logic from view rendering:
- **`store/useFinanceStore.js`**: Houses all transactions formatting and filter preservation logic. Zustand handles rendering the side-effects.
- **`components/`**: Modularized presentation bits. Components like `SummaryCards.jsx` rely entirely on `useMemo` computation maps against the centralized Zustand store, preventing needless reconciliations.
- **Extensible Schema**: The data layer is kept flat and generic, meaning hooking this frontend into a real backend endpoint (e.g. Firebase or a Node API) merely requires replacing the Zustand persistence engine natively with an Axios/Fetch wrapper logic block.
