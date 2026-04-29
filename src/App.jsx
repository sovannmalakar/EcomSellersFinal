import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectCurrentPage, selectSidebarOpen, toggleSidebar } from './store/slices/navigationSlice';
import Sidebar from './components/Layout/Sidebar';
import Topbar from './components/Layout/Topbar';
import Dashboard from './components/Dashboard/Dashboard';
import Campaigns from './components/Campaigns/Campaigns';
import Products from './components/Products/Products';
import Analytics from './components/Analytics/Analytics';
import Keywords from './components/Keywords/Keywords';
import AIOptimizer from './components/AIOptimizer/AIOptimizer';
import Reports from './components/Reports/Reports';
import PlaceholderPage from './components/Common/PlaceholderPage';

const pageMap = {
  dashboard: <Dashboard />,
  campaigns: <Campaigns />,
  products: <Products />,
  analytics: <Analytics />,
  keywords: <Keywords />,
  'ai-optimizer': <AIOptimizer />,
  reports: <Reports />,
  'bid-manager': <PlaceholderPage pageId="bid-manager" />,
  integrations: <PlaceholderPage pageId="integrations" />,
  settings: <PlaceholderPage pageId="settings" />,
};

function App() {
  const currentPage = useSelector(selectCurrentPage);
  const sidebarOpen = useSelector(selectSidebarOpen);
  const dispatch = useDispatch();

  return (
    <div className={`app-root${sidebarOpen ? '' : ' sidebar-collapsed'}`}>
      <Sidebar isOpen={sidebarOpen} />
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="sidebar-overlay" onClick={() => dispatch(toggleSidebar())} />
      )}
      <main className="main-content">
        <Topbar />
        <div className="page-wrapper">
          {pageMap[currentPage] || <Dashboard />}
        </div>
      </main>
    </div>
  );
}

export default App;
