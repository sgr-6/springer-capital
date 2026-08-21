# Enterprise Sales Dashboard

A highly polished, production-ready Sales Dashboard built for a competitive frontend engineering assessment. The application fetches, filters, and visualizes comprehensive sales data across multiple years using a scalable modern architecture.

## 🚀 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript (Strict Mode)
- **Styling:** Tailwind CSS (with clsx and tailwind-merge)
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

## ✨ Implemented Enhancements (The "Kaggle" Requirement)

1. **API Integration (`app/api/sales/route.ts`)**: Serves realistic mock sales data (Years 2022-2024). Includes a simulated network delay to demonstrate loading states gracefully.
2. **Custom Threshold Filter**: Users can enter a numerical value to dynamically filter out data points where sales fall below the threshold.
3. **Dynamic Chart Toggling**: A seamless UI to switch the visualization between Bar, Line, and Pie charts without re-fetching data.
4. **Robust Error & Loading States**: Enterprise-grade UI feedback mechanisms when the API is resolving or fails.

## ⚙️ Setup Instructions

Ensure you have Node.js 18+ installed on your local machine.

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to interact with the dashboard.
