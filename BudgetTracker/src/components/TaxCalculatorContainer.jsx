import React, { useState } from 'react';
import TaxCalculator from '../components/TaxCalculator';

const TaxCalculatorContainer = () => {
  const [income, setIncome] = useState(50000);
  const [taxRate, setTaxRate] = useState(20);

  const handleCalculate = (newIncome, newTaxRate) => {
    setIncome(newIncome);
    setTaxRate(newTaxRate);
  };

  return (
    <div>
      <h1>Budget Planner</h1>
      <div>
        <label>Income: </label>
        <input 
          type="number" 
          value={income} 
          onChange={(e) => setIncome(e.target.value)} 
        />
      </div>
      <div>
        <label>Tax Rate (%): </label>
        <input 
          type="number" 
          value={taxRate} 
          onChange={(e) => setTaxRate(e.target.value)} 
        />
      </div>
      <TaxCalculator 
        income={income} 
        taxRate={taxRate} 
        onCalculate={handleCalculate} 
      />
    </div>
  );
};

export default TaxCalculatorContainer;