# Zorvyn Pulse - Finance Dashboard UI

A clean and interactive frontend-only finance dashboard built for a UI evaluation assignment.  
The project focuses on component design, dashboard structure, basic data handling, and user interaction using mock financial data.

## Live Demo
Add your deployed Vercel or Netlify link here.

## Repository
(https://github.com/Mayank1234K/finance-dashboard)

## Features

### 1. Dashboard Overview
- Summary cards for Total Balance, Income, and Expenses
- Time-based visualization using a monthly balance trend chart
- Category-based visualization using a spending breakdown chart

### 2. Transactions Section
- Transaction list with date, amount, category, type, and description
- Search by description, category, or transaction ID
- Filter by transaction type and category
- Sort by newest, oldest, amount high to low, or amount low to high

### 3. Simulated Role-Based UI
- Viewer role can only view dashboard content
- Admin role can add, edit, and delete transactions
- Role switching is demonstrated on the frontend through a dropdown

### 4. Insights Section
- Highest spending category
- Monthly comparison
- Largest expense observation

### 5. State Management
- Centralized state using React Context API + useReducer
- Shared state handles:
  - transactions
  - filters
  - selected role
  - modal state for add/edit actions

### 6. UI/UX
- Responsive layout for desktop, tablet, and mobile
- Clear visual hierarchy
- Graceful empty state for no matching transaction results

## Tech Stack
- React
- Vite
- Recharts
- CSS

## Folder Structure
```txt
src/
├─ components/
├─ context/
├─ data/
├─ pages/
├─ styles/
├─ utils/
├─ App.jsx
└─ main.jsx
```

## How to Run Locally

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
```

## Assumptions
- This dashboard uses mock static data as allowed in the assignment.
- Role-based access is simulated on the frontend only.
- No backend or authentication logic is implemented because it is outside the assignment scope.

## Approach
I designed the dashboard as a single-page finance overview to keep navigation simple and make important information visible immediately. The layout prioritizes summary metrics first, followed by visual trends, insights, and finally detailed transactions.

For state management, I used Context API with useReducer because it provides a scalable but lightweight structure for handling transactions, role changes, filters, and modal actions.

## Future Enhancements implemented
- Dark/light mode toggle
- Local storage persistence
- CSV export
- Mock API integration
- Additional charts and date range filters



## Submission Checklist
- [ ] GitHub repository uploaded
- [ ] Live deployment added
- [ ] README completed
- [ ] Screenshots added
- [ ] Final UI reviewed on desktop and mobile
- [ ] Code formatted and cleaned