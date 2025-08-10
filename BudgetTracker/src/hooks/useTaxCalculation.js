import { useState } from 'react';

export const useTaxCalculation = (initialIncome, initialTaxRate, onCalculate) => {
  const [taxAmount, setTaxAmount] = useState(0);

  const handleCalculate = () => {
    const calculatedTax = (initialIncome * initialTaxRate) / 100;
    setTaxAmount(calculatedTax);
    onCalculate(initialIncome, initialTaxRate); // Optional: Pass data to parent
  };

  return { taxAmount, handleCalculate };
};