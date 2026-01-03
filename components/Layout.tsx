
import React from 'react';
import BottomNav from './BottomNav';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: 'dashboard' | 'wallet' | 'budget' | 'settings';
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab }) => {
  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto relative bg-background-dark shadow-2xl">
      <main className="flex-1 overflow-y-auto pb-24 no-scrollbar">
        {children}
      </main>
      <BottomNav activeTab={activeTab} />
    </div>
  );
};

export default Layout;
