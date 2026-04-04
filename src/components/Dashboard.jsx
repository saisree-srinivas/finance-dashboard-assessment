import React, { useMemo } from 'react';
import { useFinanceStore } from '../store/useFinanceStore';
import { formatCurrency } from '../utils/formatters';
import { Wallet, TrendingUp, TrendingDown, Lightbulb, AlertCircle } from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  BarChart,
  Bar
} from 'recharts';

const PIE_COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6'];

const Dashboard = () => {
  const transactions = useFinanceStore((state) => state.transactions);

  const { totalIncome, totalExpenses, balance, pieData, lineData, highestCategory, highestExpense, monthlyExpenseData } = useMemo(() => {
    let inc = 0;
    let exp = 0;
    const expByCategory = {};

    transactions.forEach((t) => {
      if (t.type === 'income') {
        inc += t.amount;
      } else if (t.type === 'expense') {
        const absAmount = Math.abs(t.amount);
        exp += absAmount;
        expByCategory[t.category] = (expByCategory[t.category] || 0) + absAmount;
      }
    });

    const cPieData = Object.keys(expByCategory)
      .map((key) => ({
        name: key,
        value: expByCategory[key],
      }))
      .sort((a, b) => b.value - a.value);

    const sortedTxs = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
    let cumulative = 0;
    const dateMap = {};
    sortedTxs.forEach(t => {
      cumulative += t.amount;
      dateMap[t.date] = cumulative;
    });

    const cLineData = Object.keys(dateMap).map(date => ({
      date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      balance: dateMap[date]
    }));

    // Insights Calculations
    const topCategoryName = cPieData.length > 0 ? cPieData[0].name : 'N/A';

    // Find highest single expense transaction (smallest negative amount)
    const expensesOnly = [...transactions].filter(t => t.type === 'expense');
    const highestExpenseObj = expensesOnly.sort((a, b) => a.amount - b.amount)[0];

    // Calculate Monthly Expenses
    const monthlyExpenses = {};
    expensesOnly.forEach(t => {
      const date = new Date(t.date);
      const yearMonth = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const disp = date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
      if (!monthlyExpenses[yearMonth]) {
        monthlyExpenses[yearMonth] = { disp, amount: 0 };
      }
      monthlyExpenses[yearMonth].amount += Math.abs(t.amount);
    });

    const cMonthlyExpenseData = Object.keys(monthlyExpenses).sort().map(key => ({
      month: monthlyExpenses[key].disp,
      expense: monthlyExpenses[key].amount
    }));

    return {
      totalIncome: inc,
      totalExpenses: exp,
      balance: inc - exp,
      pieData: cPieData,
      lineData: cLineData,
      highestCategory: topCategoryName,
      highestExpense: highestExpenseObj,
      monthlyExpenseData: cMonthlyExpenseData
    };
  }, [transactions]);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-center mb-2">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Financial Dashboard</h1>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center space-x-4">
          <div className="p-3 shrink-0 bg-blue-100 dark:bg-blue-900/50 rounded-full text-blue-600 dark:text-blue-400">
            <Wallet className="w-6 h-6" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Balance</p>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100" title={formatCurrency(balance)}>
              {Math.abs(balance) > 10000 ? formatCurrency(balance).split('.')[0] + '...' : formatCurrency(balance)}
            </h3>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center space-x-4">
          <div className="p-3 shrink-0 bg-green-100 dark:bg-green-900/50 rounded-full text-green-600 dark:text-green-400">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Income</p>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100" title={formatCurrency(totalIncome)}>
              {Math.abs(totalIncome) > 10000 ? formatCurrency(totalIncome).split('.')[0] + '...' : formatCurrency(totalIncome)}
            </h3>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center space-x-4">
          <div className="p-3 shrink-0 bg-red-100 dark:bg-red-900/50 rounded-full text-red-600 dark:text-red-400">
            <TrendingDown className="w-6 h-6" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Expenses</p>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100" title={formatCurrency(totalExpenses)}>
              {Math.abs(totalExpenses) > 10000 ? formatCurrency(totalExpenses).split('.')[0] + '...' : formatCurrency(totalExpenses)}
            </h3>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Line Chart: Balance Trend */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-6">Balance Trend</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                <XAxis dataKey="date" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} dx={-10} />
                <RechartsTooltip formatter={(value) => formatCurrency(Number(value))} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Line type="monotone" dataKey="balance" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart: Spending Breakdown */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-6">Spending Breakdown</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={80} outerRadius={120} paddingAngle={5} dataKey="value" stroke="none">
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip formatter={(value) => formatCurrency(Number(value))} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '14px', paddingTop: '10px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Monthly Expense Comparison */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-6">Monthly Expense Comparison</h3>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyExpenseData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
              <XAxis dataKey="month" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} dy={10} />
              <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} dx={-10} />
              <RechartsTooltip cursor={{ fill: 'rgba(0,0,0,0.05)' }} formatter={(value) => formatCurrency(Number(value))} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Bar dataKey="expense" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Insights Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/50 p-6 rounded-2xl flex items-start space-x-4">
          <div className="p-3 bg-blue-100 dark:bg-blue-800 rounded-full text-blue-600 dark:text-blue-300">
            <Lightbulb className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-lg font-semibold text-blue-900 dark:text-blue-100">Top Category</h4>
            <p className="text-blue-700 dark:text-blue-300 mt-1">You spent the most on <strong>{highestCategory}</strong> this month.</p>
          </div>
        </div>

        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-900/50 p-6 rounded-2xl flex items-start space-x-4">
          <div className="p-3 bg-amber-100 dark:bg-amber-800 rounded-full text-amber-600 dark:text-amber-300">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-lg font-semibold text-amber-900 dark:text-amber-100">Highest Expense</h4>
            {highestExpense ? (
              <p className="text-amber-700 dark:text-amber-300 mt-1">Your largest single cost was <strong>{highestExpense.description}</strong> for {formatCurrency(Math.abs(highestExpense.amount))}.</p>
            ) : (
              <p className="text-amber-700 dark:text-amber-300 mt-1">No expenses recorded yet.</p>
            )}
          </div>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
