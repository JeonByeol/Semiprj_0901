import React from "react";

import Header from "./Header";
import Footer from "./Footer";

const MainLayout = ({ children, onNavigate, currentUser, onLogout }) => (
  <div className="flex flex-col min-h-screen">
    <Header
      onNavigate={onNavigate}
      currentUser={currentUser}
      onLogout={onLogout}
    />
    <main className="flex-grow bg-gray-50">{children}</main>
    <Footer />
  </div>
);

export default MainLayout;
