import React, { useState } from 'react';
import styled from 'styled-components';
import { FiPercent, FiDollarSign, FiInfo } from 'react-icons/fi';

const Container = styled.div`
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  margin-bottom: 24px;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 20px;
`;

const Title = styled.h3`
  font-size: 1.25rem;
  color: #333;
`;

const Form = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  font-size: 14px;
  color: #555;
  display: flex;
  align-items: center;
  gap: 6px;
`;

const Input = styled.input`
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: #f9f9f9;
  color: #333;
`;

const Select = styled.select`
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: #f9f9f9;
  color: #333;
`;

const Results = styled.div`
  grid-column: 1 / -1;
  background: #f5f5f5;
  border-radius: 8px;
  padding: 20px;
  margin-top: 16px;
`;

const ResultRow = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid #eee;
  
  &:last-child {
    border-bottom: none;
    font-weight: 600;
    font-size: 1.1rem;
  }
`;

const TaxInfo = styled.div`
  grid-column: 1 / -1;
  background: #fff8e6;
  border: 1px solid #ffecb3;
  border-radius: 8px;
  padding: 12px;
  color: #5d4037;
  font-size: 14px;
  display: flex;
  gap: 8px;
`;

// Helper function to format INR currency
const formatINR = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount);
};

const TaxCalculator = () => {
  const [amount, setAmount] = useState('');
  const [taxType, setTaxType] = useState('gst');
  const [taxRate, setTaxRate] = useState('18');
  const [includeTax, setIncludeTax] = useState(false);

  const calculateTax = () => {
    const amountValue = parseFloat(amount) || 0;
    const rate = parseFloat(taxRate) / 100;

    if (taxType === 'gst') {
      if (includeTax) {
        // Reverse calculate GST (amount includes tax)
        const baseAmount = amountValue / (1 + rate);
        const tax = amountValue - baseAmount;
        return {
          baseAmount,
          tax,
          total: amountValue,
          breakdown: [
            { label: 'Base Amount', value: baseAmount },
            { label: `GST (${taxRate}%)`, value: tax }
          ]
        };
      } else {
        // Normal GST calculation
        const tax = amountValue * rate;
        return {
          baseAmount: amountValue,
          tax,
          total: amountValue + tax,
          breakdown: [
            { label: 'Base Amount', value: amountValue },
            { label: `GST (${taxRate}%)`, value: tax }
          ]
        };
      }
    } else {
      // Income tax calculation
      const tax = amountValue * rate;
      return {
        baseAmount: amountValue,
        tax,
        total: amountValue - tax,
        breakdown: [
          { label: 'Gross Income', value: amountValue },
          { label: `Tax (${taxRate}%)`, value: -tax },
        ]
      };
    }
  };

  const { breakdown, total } = calculateTax();

  return (
    <Container>
      <Header>
        <FiPercent />
        <Title>Tax Calculator</Title>
      </Header>
      
      <Form>
        <FormGroup>
          <Label>
            <FiDollarSign size={14} />
            Amount
          </Label>
          <Input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
          />
        </FormGroup>

        <FormGroup>
          <Label>Tax Type</Label>
          <Select value={taxType} onChange={(e) => setTaxType(e.target.value)}>
            <option value="gst">GST</option>
            <option value="income">Income Tax</option>
          </Select>
        </FormGroup>

        <FormGroup>
          <Label>Tax Rate (%)</Label>
          <Select value={taxRate} onChange={(e) => setTaxRate(e.target.value)}>
            {taxType === 'gst' ? (
              <>
                <option value="5">5% (Essential Goods)</option>
                <option value="12">12%</option>
                <option value="18">18% (Standard Rate)</option>
                <option value="28">28% (Luxury Items)</option>
              </>
            ) : (
              <>
                <option value="5">5%</option>
                <option value="10">10%</option>
                <option value="20">20%</option>
                <option value="30">30%</option>
              </>
            )}
          </Select>
        </FormGroup>

        {taxType === 'gst' && (
          <FormGroup>
            <Label>
              <input
                type="checkbox"
                checked={includeTax}
                onChange={(e) => setIncludeTax(e.target.checked)}
              />
              Amount includes GST
            </Label>
          </FormGroup>
        )}

        <TaxInfo>
          <FiInfo />
          {taxType === 'gst' 
            ? 'GST is calculated on the base amount' 
            : 'Tax is deducted from gross income'}
        </TaxInfo>
      </Form>

      <Results>
        {breakdown.map((item, index) => (
          <ResultRow key={index}>
            <span>{item.label}</span>
            <span>{formatINR(Math.abs(item.value))}</span>
          </ResultRow>
        ))}
        <ResultRow>
          <span>{taxType === 'gst' ? 'Total Amount' : 'Net Income'}</span>
          <span>{formatINR(total)}</span>
        </ResultRow>
      </Results>
    </Container>
  );
};

export default TaxCalculator;