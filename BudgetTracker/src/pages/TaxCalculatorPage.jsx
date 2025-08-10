import React, { useState } from 'react';
import styled from 'styled-components';
import { FiDollarSign, FiArrowLeft } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

// Styled components matching your dashboard
const PageContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
  font-family: 'Arial', sans-serif;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 2rem;
  gap: 1rem;
`;

const BackButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: #4f46e5;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
`;

const Card = styled.div`
  background: #f3f4f6;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const InputGroup = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-bottom: 1.5rem;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const InputLabel = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
`;

const InputField = styled.input`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
`;

const CalculateButton = styled.button`
  padding: 0.75rem 1.5rem;
  background: #4f46e5;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
  width: 100%;

  &:hover {
    background: #4338ca;
  }
`;

const ResultCard = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  margin-top: 1.5rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  text-align: center;
`;

const ResultTitle = styled.div`
  font-size: 0.875rem;
  color: #6b7280;
  margin-bottom: 0.5rem;
`;

const ResultAmount = styled.div`
  font-size: 1.75rem;
  font-weight: bold;
  color: #4f46e5;
  margin-bottom: 0.5rem;
`;

const ResultDetails = styled.div`
  font-size: 0.875rem;
  color: #6b7280;
`;

// Format currency utility
const formatUSD = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2
  }).format(amount);
};

const TaxCalculatorPage = () => {
  const navigate = useNavigate();
  const [income, setIncome] = useState(50000);
  const [taxRate, setTaxRate] = useState(20);
  const [taxAmount, setTaxAmount] = useState(10000);

  const handleCalculate = () => {
    const calculatedTax = (income * taxRate) / 100;
    setTaxAmount(calculatedTax);
  };

  return (
    <PageContainer>
      <Header>
        <BackButton onClick={() => navigate(-1)}>
          <FiArrowLeft /> Back
        </BackButton>
        <h1 style={{ margin: 0 }}>Tax Calculator</h1>
      </Header>

      <Card>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
          <FiDollarSign size={24} color="#4f46e5" />
          <h2 style={{ margin: 0 }}>Calculate Your Tax</h2>
        </div>

        <InputGroup>
          <div>
            <InputLabel>Annual Income ($)</InputLabel>
            <InputField
              type="number"
              value={income}
              onChange={(e) => setIncome(Number(e.target.value))}
              placeholder="Enter your income"
            />
          </div>
          <div>
            <InputLabel>Tax Rate (%)</InputLabel>
            <InputField
              type="number"
              value={taxRate}
              onChange={(e) => setTaxRate(Number(e.target.value))}
              placeholder="Enter tax rate"
            />
          </div>
        </InputGroup>

        <CalculateButton onClick={handleCalculate}>
          Calculate Tax
        </CalculateButton>

        {taxAmount > 0 && (
          <ResultCard>
            <ResultTitle>Estimated Tax Liability</ResultTitle>
            <ResultAmount>{formatUSD(taxAmount)}</ResultAmount>
            <ResultDetails>
              {taxRate}% of {formatUSD(income)}
            </ResultDetails>
          </ResultCard>
        )}
      </Card>

      <div style={{ marginTop: '2rem' }}>
        <Card>
          <h3 style={{ marginBottom: '1rem' }}>How It Works</h3>
          <p style={{ lineHeight: '1.6' }}>
            This calculator estimates your tax liability based on your annual income and the tax rate.
            Simply enter your income and applicable tax rate, then click "Calculate Tax" to see your
            estimated tax amount.
          </p>
        </Card>
      </div>
    </PageContainer>
  );
};

export default TaxCalculatorPage;