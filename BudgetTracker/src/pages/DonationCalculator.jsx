import React, { useState } from 'react';
import styled from 'styled-components';
import { FiPercent, FiCheckCircle } from 'react-icons/fi';
import Layout from '../layouts/Layout';

const Container = styled.div`
  max-width: 500px;
  margin: 40px auto;
  background: var(--bg-card);
  border-radius: 16px;
  box-shadow: 0 2px 16px 0 rgba(80,80,180,0.06);
  padding: 32px;
  color: var(--text-primary);
  @media (max-width: 600px) {
    padding: 16px;
    margin: 16px;
  }
`;

const Title = styled.h1`
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 18px;
  display: flex;
  align-items: center;
  gap: 12px;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const Label = styled.label`
  font-weight: 600;
  margin-bottom: 4px;
`;

const Input = styled.input`
  width: 100%;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ddd;
  font-size: 16px;
  margin-top: 4px;
`;

const Button = styled.button`
  background: var(--accent-primary);
  color: var(--text-inverse);
  border: none;
  border-radius: 10px;
  padding: 12px 0;
  font-weight: 700;
  font-size: 16px;
  cursor: pointer;
  box-shadow: 0 2px 8px 0 rgba(80,80,180,0.10);
  margin-top: 10px;
`;

const Result = styled.div`
  background: #eaff6b22;
  border-radius: 10px;
  padding: 18px;
  margin-top: 18px;
  color: var(--text-primary);
  font-size: 1.1rem;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const CharityCalculator = () => {
  const [inputs, setInputs] = useState({
    income: '',
    savings: '',
    investments: '',
    expenses: '',
  });
  const [donation, setDonation] = useState(null);
  const [showResult, setShowResult] = useState(false);

  const handleChange = e => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    const income = parseFloat(inputs.income) || 0;
    const savings = parseFloat(inputs.savings) || 0;
    const investments = parseFloat(inputs.investments) || 0;
    const expenses = parseFloat(inputs.expenses) || 0;
    
    const disposableIncome = income + savings + investments - expenses;
    const suggestedDonation = disposableIncome * 0.05; // 5% as general charity guideline
    setDonation({ disposableIncome, suggestedDonation });
    setShowResult(true);
  };

  return (
    <Layout title="Charity Calculator">
      <Container>
        <Title><FiPercent /> Charity Calculator</Title>
        <Form onSubmit={handleSubmit}>
          <div>
            <Label htmlFor="income">Annual Income (₹)</Label>
            <Input type="number" name="income" id="income" value={inputs.income} onChange={handleChange} min="0" step="1" placeholder="0" />
          </div>
          <div>
            <Label htmlFor="savings">Savings (₹)</Label>
            <Input type="number" name="savings" id="savings" value={inputs.savings} onChange={handleChange} min="0" step="1" placeholder="0" />
          </div>
          <div>
            <Label htmlFor="investments">Investments (₹)</Label>
            <Input type="number" name="investments" id="investments" value={inputs.investments} onChange={handleChange} min="0" step="1" placeholder="0" />
          </div>
          <div>
            <Label htmlFor="expenses">Essential Expenses (₹)</Label>
            <Input type="number" name="expenses" id="expenses" value={inputs.expenses} onChange={handleChange} min="0" step="1" placeholder="0" />
          </div>
          <Button type="submit"><FiPercent style={{ marginRight: 8 }} /> Calculate Donation</Button>
        </Form>
        {showResult && donation && (
          <Result>
            <div><b>Disposable Income:</b> ₹{donation.disposableIncome.toLocaleString('en-IN')}</div>
            <div><b>Suggested Donation (5%):</b> ₹{donation.suggestedDonation.toLocaleString('en-IN')}</div>
            <div style={{ color: 'var(--success)', display: 'flex', alignItems: 'center', gap: 6 }}>
              <FiCheckCircle /> Consider donating to verified NGOs like CRY, Goonj, or PM Relief Fund.
            </div>
          </Result>
        )}
      </Container>
    </Layout>
  );
};

export default CharityCalculator;