import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { navigateTo, selectCurrentPage } from '../../store/slices/navigationSlice';

const navItems = [
  { section: 'MAIN', items: [
    { id: 'dashboard', icon: 'fa-chart-pie', label: 'Dashboard' },
    { id: 'campaigns', icon: 'fa-bullhorn', label: 'Campaigns', badge: '12', badgeClass: '' },
    { id: 'products', icon: 'fa-box-open', label: 'Products' },
    { id: 'analytics', icon: 'fa-chart-line', label: 'Analytics' },
    { id: 'keywords', icon: 'fa-tags', label: 'Keywords' },
  ]},
  { section: 'AI TOOLS', items: [
    { id: 'ai-optimizer', icon: 'fa-magic', label: 'AI Optimizer', badge: 'New', badgeClass: 'badge-green' },
    { id: 'bid-manager', icon: 'fa-sliders-h', label: 'Bid Manager' },
    { id: 'reports', icon: 'fa-file-alt', label: 'Reports' },
  ]},
  { section: 'SETTINGS', items: [
    { id: 'integrations', icon: 'fa-plug', label: 'Integrations' },
    { id: 'settings', icon: 'fa-cog', label: 'Settings' },
  ]},
];

const Sidebar = ({ isOpen }) => {
  const dispatch = useDispatch();
  const currentPage = useSelector(selectCurrentPage);

  return (
    <aside className={`sidebar${isOpen ? '' : ''}`} id="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon"><i className="fas fa-robot"></i></div>
        <span className="logo-text">SellerMate<span className="logo-ai">.AI</span></span>
      </div>

      <nav className="sidebar-nav">
        {navItems.map(({ section, items }) => (
          <React.Fragment key={section}>
            <div className="nav-section-label">{section}</div>
            {items.map(({ id, icon, label, badge, badgeClass }) => (
              <a
                key={id}
                href="#"
                className={`nav-item${currentPage === id ? ' active' : ''}`}
                onClick={(e) => { e.preventDefault(); dispatch(navigateTo(id)); }}
              >
                <i className={`fas ${icon}`}></i>
                <span>{label}</span>
                {badge && <span className={`badge ${badgeClass || ''}`}>{badge}</span>}
              </a>
            ))}
          </React.Fragment>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="usage-bar">
          <div className="usage-label">
            <span>Ad Spend Limit</span>
            <span className="usage-val">$8,240 / $10k</span>
          </div>
          <div className="usage-track">
            <div className="usage-fill" style={{ width: '82%' }}></div>
          </div>
        </div>
        <div className="user-profile">
          <div className="user-avatar">JD</div>
          <div className="user-info">
            <div className="user-name">John Doe</div>
            <div className="user-role">Pro Account</div>
          </div>
          <i className="fas fa-ellipsis-v user-menu"></i>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
