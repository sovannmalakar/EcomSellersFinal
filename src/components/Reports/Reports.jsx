import React from 'react';

const reports = [
  { id: 1, name: 'Weekly Performance', meta: 'Auto-generated every Monday · Last: Apr 7', icon: 'fa-chart-line', gradient: 'linear-gradient(135deg,#6366f1,#8b5cf6)' },
  { id: 2, name: 'Campaign Deep Dive', meta: 'Manual · Last generated: Apr 10', icon: 'fa-bullseye', gradient: 'linear-gradient(135deg,#0ea5e9,#22d3ee)' },
  { id: 3, name: 'Keyword Analysis', meta: 'Auto-generated every Sunday · Last: Apr 6', icon: 'fa-search', gradient: 'linear-gradient(135deg,#f59e0b,#fbbf24)' },
  { id: 4, name: 'Product Performance', meta: 'Manual · Last generated: Apr 8', icon: 'fa-box-open', gradient: 'linear-gradient(135deg,#10b981,#34d399)' },
];

const Reports = () => (
  <section className="page" id="page-reports">
    <div className="page-header-row">
      <div>
        <h2 className="section-title">Reports</h2>
        <p className="section-sub">Generate and schedule automated performance reports</p>
      </div>
      <div className="page-actions">
        <button className="btn-primary"><i className="fas fa-plus"></i> Create Report</button>
      </div>
    </div>
    <div className="reports-grid">
      {reports.map(r => (
        <div className="report-card" key={r.id}>
          <div className="report-icon" style={{ background: r.gradient }}>
            <i className={`fas ${r.icon}`}></i>
          </div>
          <div className="report-info">
            <div className="report-name">{r.name}</div>
            <div className="report-meta">{r.meta}</div>
          </div>
          <div className="report-actions">
            <button className="btn-icon-sm"><i className="fas fa-eye"></i></button>
            <button className="btn-icon-sm"><i className="fas fa-download"></i></button>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Reports;
