import './App.css';
import { AgGridReact } from 'ag-grid-react';
import{useEffect,useState} from 'react'
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';

ModuleRegistry.registerModules([AllCommunityModule]);

function App() {
  // const rowData = [
  //   { symbol: 'EURUSD', price: 1.0921, quantity: 10000, status: 'filled' },
  //   { symbol: 'BTCUSDT', price: 62000, quantity: 0.5, status: 'pending' },
  //   { symbol: 'AAPL', price: 189.5, quantity: 100, status: 'pending' },
  // ];
  const [rowData, setRowData] = useState([{ symbol: 'EURUSD', price: 1.0921, quantity: 20000000, status: 'filled', type:'buy' },
    { symbol: 'BTCUSDT', price: 62000, quantity: 0.5, status: 'pending',type:'sell' },
     { symbol: 'AAPL', price: 189.5, quantity: 100, status: 'pending',type:'buy' }]);
     const maxQuantity = Math.max(...rowData.map(row => row.quantity));

     const showProgress = (params) => {
      const qty = params.value;
      const barWidth = (qty / maxQuantity) * 100;
    
      return (
        <div style={{ background: '#eee', width: '100%', borderRadius: '4px' }}>
          <div style={{ 
            color:'black',
            width: barWidth + '%', 
            background: 'steelblue', 
            height: '20px',
            borderRadius: '4px',
            display:'flex',
            paddingLeft:'6px',
            alignItems:'center'
          }}>{qty}
          </div>
        </div>
      );
    };
  const actionCellRenderer=(params)=>{
    return (
      <button
        onClick={() => alert(`Cancelling order for ${params.data.symbol}`)}
        style={{ 
          color: 'red', 
          border: '1px solid red', 
          background: 'transparent',
          cursor: 'pointer',
          borderRadius: '4px',
          padding: '2px 8px'
        }}
      >
        Cancel
      </button>
    );
  }
  const statusCellRenderer = (params) => {
    const color = params.value === 'filled' ? 'green' : 'orange';
    return (
      <span style={{ color, fontWeight: 'bold' }}>
        {params.value}
      </span>
    );
  };
  const columnDefs = [
    { field: 'symbol', sortable: true, filter: true },
    { field: 'price', sortable: true, filter: true },
    { field: 'quantity', sortable: true, filter: true,cellRenderer:showProgress },
    { field: 'status', sortable: true, filter: true, cellRenderer: statusCellRenderer },
    {headerName:'Action', cellRenderer:actionCellRenderer}
  ];
  const getRowStyle = (params) => {
    if (params.data.type === 'buy') {
      return { background: 'rgba(0, 255, 0, 0.1)' };
    }
    if (params.data.type === 'sell') {
      return { background: 'rgba(255, 0, 0, 0.1)' };
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setRowData(prev => prev.map(row => ({
        ...row,
        price: parseFloat((row.price * (1 + (Math.random() - 0.5) * 0.001)).toFixed(4))
      })));
    }, 1000);
  
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="ag-theme-alpine" style={{ height: '400px', width: '100%' }}>
      <AgGridReact rowData={rowData} columnDefs={columnDefs} rowSelection="multiple"
          getRowStyle={getRowStyle}  // ← row level styling

  animateRows={true}
  pagination={true}
  paginationPageSize={12} />
    </div>

/* <AgGridReact
ref={gridRef}
rowData={orders}
columnDefs={columnDefs}
getRowId={(params) => params.data.price} // ← unique identifier
/> */
  );
}

export default App;
