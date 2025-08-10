// src/components/FinancialCharts.jsx
import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts';
import styled from 'styled-components';

const ChartsContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-xl);
  margin-bottom: var(--space-xl);

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ChartCard = styled.div`
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  padding: var(--space-xl);
`;

const prepareChartData = (transactions) => {
  // 1. Monthly Summary
  const monthlyData = transactions.reduce((acc, tx) => {
    const date = new Date(tx.date);
    const monthYear = `${date.getFullYear()}-${(date.getMonth()+1).toString().padStart(2, '0')}`;
    
    if (!acc[monthYear]) {
      acc[monthYear] = { income: 0, expense: 0 };
    }
    
    tx.type === 'income' 
      ? acc[monthYear].income += tx.amount
      : acc[monthYear].expense += tx.amount;
    
    return acc;
  }, {});

  const monthlyChartData = Object.entries(monthlyData)
    .map(([name, values]) => ({
      name: name.split('-')[1], // Show only month
      income: values.income,
      expense: values.expense
    }))
    .slice(-6); // Last 6 months

  // 2. Category Breakdown
  const categoryData = transactions
    .filter(tx => tx.type === 'expense')
    .reduce((acc, tx) => {
      acc[tx.category] = (acc[tx.category] || 0) + tx.amount;
      return acc;
    }, {});

  const categoryChartData = Object.entries(categoryData)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5); // Top 5 categories

  return { monthlyChartData, categoryChartData };
};

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

const FinancialCharts = ({ transactions }) => {
  const { monthlyChartData, categoryChartData } = prepareChartData(transactions);

  return (
    <ChartsContainer>
      <ChartCard>
        <h3>Monthly Cash Flow</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={monthlyChartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip 
              formatter={(value) => `₹${value.toLocaleString('en-IN')}`}
              labelFormatter={(label) => `Month: ${label}`}
            />
            <Legend />
            <Bar dataKey="income" fill="#10b981" name="Income" />
            <Bar dataKey="expense" fill="#ef4444" name="Expenses" />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard>
        <h3>Spending by Category</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={categoryChartData}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
              nameKey="name"
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            >
              {categoryChartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => `₹${value.toLocaleString('en-IN')}`} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </ChartCard>
    </ChartsContainer>
  );
};

export default FinancialCharts;