import React from 'react';


function Navbar() {
  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      padding: '15px 50px',
      backgroundColor: '#282c34',
      color: 'white'
    }}>
      <div style={{ fontSize: '24px', fontWeight: 'bold' }}>SmartShop</div>
      <ul style={{ display: 'flex', listStyle: 'none', gap: '20px' }}>
        <li>Home</li>
        <li>Products</li>
        <li>AI Chat</li>
        <li>Login</li>
      </ul>
    </nav>
  );
}

export default Navbar;