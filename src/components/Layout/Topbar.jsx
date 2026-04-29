import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleSidebar, selectPageTitle } from '../../store/slices/navigationSlice';

const Topbar = () => {
  const dispatch = useDispatch();
  const pageTitle = useSelector(selectPageTitle);

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="sidebar-toggle" onClick={() => dispatch(toggleSidebar())}>
          <i className="fas fa-bars"></i>
        </button>
        <div className="page-title">{pageTitle}</div>
        <div className="breadcrumb">
          <span>Home</span> / <span>{pageTitle}</span>
        </div>
      </div>
      <div className="topbar-right">
        <div className="date-picker">
          <i className="fas fa-calendar-alt"></i>
          <span>Apr 1 – Apr 12, 2026</span>
          <i className="fas fa-chevron-down"></i>
        </div>
        <div className="marketplace-select">
          <img
            src="https://cdn.jsdelivr.net/gh/hjnilsson/country-flags@latest/svg/us.svg"
            className="flag"
            alt="US"
          />
          <span>Amazon US</span>
          <i className="fas fa-chevron-down"></i>
        </div>
        <button className="btn-icon">
          <i className="fas fa-bell"></i>
          <span className="notif-dot"></span>
        </button>
        <button className="btn-icon">
          <i className="fas fa-question-circle"></i>
        </button>
      </div>
    </header>
  );
};

export default Topbar;
