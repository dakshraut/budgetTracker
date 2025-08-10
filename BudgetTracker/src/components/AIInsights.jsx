// src/components/AIInsights.jsx
import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FiActivity, FiTrendingUp, FiAlertCircle } from 'react-icons/fi';

const Container = styled.div`
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  padding: var(--space-xl);
  margin-bottom: var(--space-xl);
`;

const InsightItem = styled.div`
  display: flex;
  gap: var(--space-md);
  padding: var(--space-md) 0;
  border-bottom: 1px solid var(--border-primary);
  
  &:last-child {
    border-bottom: none;
  }
`;

const InsightIcon = styled.div`
  color: ${props => 
    props.type === 'positive' ? 'var(--success)' : 
    props.type === 'warning' ? 'var(--warning)' : 'var(--danger)'};
  font-size: 1.2rem;
`;

const InsightText = styled.div`
  flex: 1;
`;

const generateInsights = (transactions, goals) => {
  const insights = [];
  
  // 1. Spending Pattern Analysis
  const spendingByCategory = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  if (Object.keys(spendingByCategory).length > 0) {
    const topCategory = Object.entries(spendingByCategory)
      .sort((a, b) => b[1] - a[1])[0];
      
    insights.push({
      text: `You spend most on ${topCategory[0]} (₹${topCategory[1].toLocaleString('en-IN')})`,
      type: 'warning',
      icon: <FiAlertCircle />
    });
  }

  // 2. Savings Rate Analysis
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
    
  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  if (totalIncome > 0) {
    const savingsRate = ((totalIncome - totalExpenses) / totalIncome * 100).toFixed(1);
    insights.push({
      text: `Your savings rate is ${savingsRate}% of income`,
      type: savingsRate > 20 ? 'positive' : 'warning',
      icon: <FiTrendingUp />
    });
  }

  // 3. Goal Progress Analysis
  if (goals.length > 0) {
    const closestGoal = goals.reduce((prev, curr) => {
      const prevProgress = (prev.currentAmount / prev.targetAmount) * 100;
      const currProgress = (curr.currentAmount / curr.targetAmount) * 100;
      return (currProgress < 100 && currProgress > prevProgress) ? curr : prev;
    });

    insights.push({
      text: `Closest goal "${closestGoal.title}" is ${Math.round((closestGoal.currentAmount / closestGoal.targetAmount) * 100)}% complete`,
      type: 'positive',
      icon: <FiActivity />
    });
  }

  return insights.length > 0 ? insights : [{
    text: "Add more transactions to generate insights",
    type: 'neutral'
  }];
};

const AIInsights = ({ transactions, goals }) => {
  const [insights, setInsights] = useState([]);

  useEffect(() => {
    setInsights(generateInsights(transactions, goals));
  }, [transactions, goals]);

  return (
    <Container>
      <h3>AI-Powered Insights</h3>
      {insights.map((insight, i) => (
        <InsightItem key={i}>
          <InsightIcon type={insight.type}>
            {insight.icon}
          </InsightIcon>
          <InsightText>{insight.text}</InsightText>
        </InsightItem>
      ))}
    </Container>
  );
};

export default AIInsights;