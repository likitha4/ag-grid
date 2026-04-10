import './App.css';
import { AgGridReact } from 'ag-grid-react';
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';

ModuleRegistry.registerModules([AllCommunityModule]);

function App() {
  const rowData = [
    { symbol: 'EURUSD', price: 1.0921, quantity: 10000, status: 'filled' },
    { symbol: 'BTCUSDT', price: 62000, quantity: 0.5, status: 'pending' },
    { symbol: 'AAPL', price: 189.5, quantity: 100, status: 'pending' },
  ];

  const columnDefs = [
    { field: 'symbol', sortable: true, filter: true },
    { field: 'price', sortable: true, filter: true },
    { field: 'quantity', sortable: true, filter: true },
    { field: 'status', sortable: true, filter: true },
  ];

  return (
    <div className="ag-theme-alpine" style={{ height: '400px', width: '100%' }}>
      <AgGridReact rowData={rowData} columnDefs={columnDefs} />
    </div>
  );
}

export default App;
