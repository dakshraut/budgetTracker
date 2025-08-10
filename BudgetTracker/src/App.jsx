import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import TaxCalculatorContainer from './components/TaxCalculatorContainer';
import { AppProvider } from './context/AppContext';
import NotificationSystem from './components/NotificationSystem';

// Import pages
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Analytics from './pages/Analytics';
import Budget from './pages/Budget';
import Goals from './pages/Goals';
import Settings from './pages/Settings';
import EthicalFinanceGuide from './pages/EthicalFinanceGuide'; 
import DonationCalculator from './pages/DonationCalculator';  
import Help from './pages/Help';
import TaxCalculatorPage from './pages/TaxCalculatorPage'; // Add this import

const AppRouter = () => {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Main application routes */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/budget" element={<Budget />} />
          <Route path="/goals" element={<Goals />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/finance-guide" element={<EthicalFinanceGuide />} />
          <Route path="/donation-calculator" element={<DonationCalculator />} />
          <Route path="/help" element={<Help />} />
          
          {/* Add the new tax calculator route */}
          <Route path="/tax-calculator" element={<TaxCalculatorPage />} />
          
          {/* Default redirect to dashboard */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          
          {/* Catch all other routes */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
        
        {/* Global notification system */}
        <NotificationSystem />
      </div>
    </Router>
  );
};

function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );
}

export default App;