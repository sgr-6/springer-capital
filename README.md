# Enterprise Sales Dashboard

A sales dashboard built for a frontend engineering assessment. It fetches monthly sales data from a Next.js API route and shows it as a bar, line or pie chart, with a threshold filter. The UI follows the Atomic Design pattern.

## 🚀 Tech Stack

- **Framework:** Next.js 15 (App Router) with React 19
- **Language:** TypeScript (Strict Mode)
- **Styling:** Tailwind CSS 4 (with clsx and tailwind-merge)
- **Charting:** Recharts
- **Icons:** Lucide React

## 🏗️ Architecture: Atomic Design Principle

The project rigorously follows the Atomic Design methodology, ensuring components are modular, reusable, and maintainable.

- **`types/`**: Global TypeScript interfaces (`SalesData`) serving as the source of truth for API responses and component props.
- **`components/atoms/`**: The smallest building blocks.
  - `Button.tsx`: A flexible, variant-based button component.
  - `Input.tsx`: A robust input component supporting validation states and labels.
- **`components/molecules/`**: Combinations of atoms.
  - `ChartControls.tsx`: Combines `Button` atoms into a toggle group and an `Input` atom for threshold filtering.
- **`components/organisms/`**: Complex UI sections composing molecules and atoms.
  - `SalesChart.tsx`: The primary visualization engine built with Recharts, handling dynamic chart rendering based on props.
- **`components/templates/`**: Page-level structures.
  - `DashboardLayout.tsx`: The primary wrapper establishing the header, main content area, and footer grid.

## ✨ Features

1. **Mock sales API (`app/api/sales/route.ts`)**: `GET /api/sales` returns monthly `sales` and `revenue` figures for 2022–2024. The values are randomly generated on each request, and a 500 ms delay simulates network latency so the loading state shows.
2. **Sales threshold filter**: enter a number to hide every month whose sales fall below it. A message is shown when nothing matches.
3. **Chart type toggle**: switch between Bar, Line and Pie charts without re-fetching data.
4. **Loading and error states** while the API request is pending or if it fails.

## ⚙️ Setup Instructions

Requires Node.js 18.18 or later (`.node-version` pins Node 20, which is used for the Render deployment).

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to interact with the dashboard.

Other scripts:

```bash
npm run build   # production build
npm start       # serve the production build
npm run lint    # ESLint
```
