import React from 'react';
import Navbar from './Navbar';

const Layout = ({ children }) => {
  return (
    <div className="flex flex-col" style={{ minHeight: '100vh' }}>
      <Navbar />
      <main className="container" style={{ flex: 1, paddingBottom: '2rem' }}>
        {children}
      </main>
      <footer style={{ backgroundColor: 'white', padding: '1.5rem 0', marginTop: 'auto', borderTop: '1px solid #e5e7eb' }}>
        <div className="container text-center">
          <p style={{ margin: 0 }}>&copy; {new Date().getFullYear()} VendasOnline. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
