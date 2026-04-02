# FinFlow — Finance Dashboard

A polished, fully responsive finance dashboard built with React, TypeScript, Vite, Tailwind CSS, and Recharts.

## Features

- **Summary Cards** — Total Balance, Income, and Expenses with live calculations
- **Analytics Charts** — Monthly balance trend (LineChart) + Category breakdown (PieChart)
- **Insights Panel** — Top spending category, highest expense month, net savings
- **Transactions Table** — Search, filter by type/category, sort by date/amount
- **Role System** — Viewer (read-only) and Admin (add, edit, delete) roles
- **Add/Edit Modal** — Form with validation for creating and editing transactions
- **Dark Mode** — Full dark/light toggle, persisted to localStorage
- **Data Persistence** — Transactions, role, and theme saved in localStorage
- **Empty States** — Friendly messages when no data matches filters
- **Mobile-First** — Fully responsive layout with sidebar on desktop

## Tech Stack

| Tool | Purpose |
|---|---|
| React 18 | UI framework |
| TypeScript | Type safety |
| Vite | Build tool & dev server |
| Tailwind CSS | Utility-first styling |
| Recharts | Chart visualizations |
| Lucide React | Icon library |

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
# http://localhost:5173
```

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Header.tsx           # Top navigation with dark mode & role switcher
│   ├── Sidebar.tsx          # Desktop sidebar navigation
│   ├── SummaryCard.tsx      # Balance / Income / Expense cards
│   ├── ChartsSection.tsx    # Line + Pie charts
│   ├── InsightsSection.tsx  # 3 insight cards
│   ├── TransactionTable.tsx # Filterable, sortable transaction list
│   ├── TransactionModal.tsx # Add/Edit modal form
│   ├── RoleSwitcher.tsx     # Viewer / Admin toggle
│   └── EmptyState.tsx       # Empty state placeholder
├── context/
│   └── DashboardContext.tsx # Global state (Context API)
├── data/
│   └── transactions.ts      # 20 realistic mock transactions
├── pages/
│   └── Dashboard.tsx        # Main dashboard page
├── types/
│   └── transaction.ts       # TypeScript interfaces
├── utils/
│   └── calculations.ts      # Financial calculation helpers
├── App.tsx
├── main.tsx
└── index.css
```

## Role Behavior

| Feature | Viewer | Admin |
|---|---|---|
| View transactions | ✅ | ✅ |
| Search & filter | ✅ | ✅ |
| Add transaction | ❌ | ✅ |
| Edit transaction | ❌ | ✅ |
| Delete transaction | ❌ | ✅ |

Switch roles via the toggle in the top-right header.

## Mock Data

20 realistic Indian transactions across 5 months (Jan–May 2024) covering:
Salary, Freelance, Food, Shopping, Travel, Bills, Entertainment, Healthcare, Investment
