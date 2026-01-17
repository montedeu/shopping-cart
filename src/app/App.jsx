import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import RootLayout from './layout/RootLayout.jsx';
import { CartProvider } from './context/CartContext.jsx';

function App() {
  return (
    <CartProvider>
      <Router>
        <RootLayout />
      </Router>
    </CartProvider>
  );
}

export default App

