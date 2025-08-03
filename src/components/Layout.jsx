import React from 'react';
import { Link } from 'react-router-dom';

const Layout = ({ children }) => {
  return (
    <div className="flex h-screen bg-gray-100">
      <div className="w-64 bg-gray-800 text-white">
        <div className="p-4 text-2xl font-bold">Dashboard</div>
        <nav className="mt-10">
          <Link to="/" className="block py-2.5 px-4 rounded transition duration-200 hover:bg-gray-700">Home</Link>
          <Link to="/notes" className="block py-2.5 px-4 rounded transition duration-200 hover:bg-gray-700">Notes</Link>
          <Link to="/assignments" className="block py-2.5 px-4 rounded transition duration-200 hover:bg-gray-700">Assignments</Link>
          <Link to="/notices" className="block py-2.5 px-4 rounded transition duration-200 hover:bg-gray-700">Notices</Link>
        </nav>
      </div>
      <div className="flex-1 flex flex-col overflow-hidden">
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-200 p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;