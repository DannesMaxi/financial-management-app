import React from 'react';
import Dashboard from './components/Dashboard';
import Reports from './pages/Reports';

const App: React.FC = () => {
  return (
    <div>
      <h1>Financial Management Application</h1>
      <Dashboard />
      <Reports />
    </div>
  );
};

export default App;