import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../../comman/Navbar';
import Footer from '../../comman/Fotter';


const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#F9F6F0] font-sans text-gray-900">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      {/* <Toaster 
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#333',
            color: '#fff',
            fontFamily: 'Manrope, sans-serif',
            fontSize: '14px',
            borderRadius: '8px',
          },
          success: {
            iconTheme: {
              primary: '#D4537E',
              secondary: '#fff',
            },
          },
        }}
      /> */}
      <Footer />
    </div>
  );
};

export default Layout;
