# Finance Dashboard (Zorvyn Frontend Assessment)

## Project Overview
This project is an interactive, frontend-first Finance Dashboard designed to track, visualize, and manage financial transactions. It provides users with an intuitive, single-page interface to view their financial health, slice data categorically, and manage records securely. 

## Features Built
- **Dynamic Dashboard Cards**: Real-time calculations of Total Income, Total Expenses, and Net Balance.
- **Recharts Visualizations**: 
  - *Balance Trend*: A chronological line chart illustrating net balance over time.
  - *Spending Breakdown*: A colorful pie chart slicing expenses by category.
- **RBAC (Role-Based Access Control)**: Simulated permission mechanisms switching between 'Admin' and 'Viewer' states.
- **Robust Transaction Management**: A dedicated transaction history table equipped with Search (by description/category) and Type filtering (Income/Expense).
- **Data Insights**: Automated contextual analysis highlighting top metrics.

## Tech Stack
- **Framework**: React (Bootstrapped with Vite)
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Visualizations**: Recharts
- **Iconography**: Lucide-React

## Role-Based Access Control (RBAC) Logic
The application includes a built-in role switcher located in the top navigation header.
- **Admin**: Has full write access. This role can trigger the 'Add Transaction' modal to push new financial records to the global store, which dynamically updates all charts, tables, and insights in real-time.
- **Viewer**: A restricted, passive state. When toggled to Viewer, the UI displays a "Read Only" badge, and the ability to append new transactions (via buttons or commands) is securely locked down and hidden from the interface.

## Developer Insights
*Personal Touch:* The dynamic insights panel—calculating the Highest Expense and Top Spending Category—was purposely implemented below the main charts to provide immediate, actionable value to the user out-of-the-box. This ensures the dashboard doesn't just present raw data, but delivers active contextual awareness.

## Setup Instructions

To get this project up and running locally, follow these simple steps:

1. **Ensure you have Node.js installed.**
2. **Navigate to the project directory:**
   ```bash
   cd zorvyn-dashboard
   ```
3. **Install the project dependencies:**
   ```bash
   npm install
   ```
4. **Start the development server:**
   ```bash
   npm run dev
   ```
5. **Open your browser:** The application will typically run on `http://localhost:5173`.
