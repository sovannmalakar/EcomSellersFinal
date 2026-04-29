import React, { useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { dismissAiBanner, selectAiBannerVisible, setChartPeriod, selectChartPeriod } from '../../store/slices/uiSlice';
import { navigateTo } from '../../store/slices/navigationSlice';
import { kpiData, topCampaigns, recommendations, revenueChartData } from '../../data/mockData';
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

// Colour palette
const C = { primary:'#6366f1', cyan:'#22d3ee', amber:'#f59e0b', green:'#10b981', red:'#ef4444', pink:'#ec4899', purple:'#8b5cf6' };

/* ── Sparkline ─────────────────────────────────────────────── */
function Sparkline({ data, color, id }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const chart = new Chart(ref.current, {
      type: 'line',
      data: {
        labels: data.map((_, i) => i),
        datasets: [{ data, borderColor: color, borderWidth: 2, tension: 0.4, fill: true,
          backgroundColor: color + '20', pointRadius: 0 }],
      },
      options: { responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
        scales: { x: { display: false }, y: { display: false } } },
    });
    return () => chart.destroy();
  }, []);
  return <canvas ref={ref} />;
}

/* ── Revenue Chart ─────────────────────────────────────────── */
function RevenueChart() {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const ctx = ref.current.getContext('2d');
    const { labels, revenue, spend } = revenueChartData;
    const chart = new Chart(ref.current, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          { label: 'Revenue', data: revenue, type: 'line', borderColor: C.cyan, backgroundColor: C.cyan+'20',
            borderWidth: 2.5, tension: 0.4, fill: true, pointBackgroundColor: C.cyan, pointRadius: 3, order: 0 },
          { label: 'Ad Spend', data: spend, type: 'bar', backgroundColor: C.primary+'60',
            borderColor: C.primary, borderWidth: 1, borderRadius: 4, order: 1 },
        ],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { position: 'top', align: 'end', labels: { usePointStyle: true, padding: 16, font: { size: 12 }, color: '#94a3b8' } },
          tooltip: { backgroundColor: '#1a1d2e', borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1,
            titleColor: '#f1f5f9', bodyColor: '#94a3b8', padding: 12 },
        },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { font: { size: 11 }, color: '#64748b' } },
          y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { font: { size: 11 }, color: '#64748b', callback: v => '$'+v.toLocaleString() } },
        },
      },
    });
    return () => chart.destroy();
  }, []);
  return <canvas ref={ref} />;
}

/* ── Donut Chart ───────────────────────────────────────────── */
function DonutChart() {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const chart = new Chart(ref.current, {
      type: 'doughnut',
      data: {
        labels: ['Sponsored Products','Sponsored Brands','Sponsored Display'],
        datasets: [{ data: [54,28,18], backgroundColor: [C.primary, C.cyan, C.amber],
          borderColor: '#1a1d2e', borderWidth: 3, hoverOffset: 6 }],
      },
      options: {
        responsive: true, maintainAspectRatio: false, cutout: '70%',
        plugins: {
          legend: { display: false },
          tooltip: { backgroundColor: '#1a1d2e', borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1,
            titleColor: '#f1f5f9', bodyColor: '#94a3b8', padding: 10 },
        },
      },
    });
    return () => chart.destroy();
  }, []);
  return <canvas ref={ref} />;
}

/* ── ACoS badge helper ─────────────────────────────────────── */
function acosBadge(val) {
  const cls = val < 20 ? 'good' : val < 25 ? 'medium' : 'high';
  return <span className={`acos ${cls}`}>{val}%</span>;
}

/* ── Dashboard Page ────────────────────────────────────────── */
const Dashboard = () => {
  const dispatch = useDispatch();
  const bannerVisible = useSelector(selectAiBannerVisible);
  const chartPeriod = useSelector(selectChartPeriod('dashboard'));

  return (
    <section className="page" id="page-dashboard">

      {/* AI Banner */}
      {bannerVisible && (
        <div className="ai-banner">
          <div className="ai-banner-icon"><i className="fas fa-robot"></i></div>
          <div className="ai-banner-text">
            <strong>AI Insight:</strong> Your Campaign <em>"Summer Sale SP"</em> has a high ACoS of 38%.
            Consider lowering bids on 6 underperforming keywords.
          </div>
          <button className="btn-primary btn-sm">Review Now</button>
          <button className="ai-banner-close" onClick={() => dispatch(dismissAiBanner())}>
            <i className="fas fa-times"></i>
          </button>
        </div>
      )}

      {/* KPI Cards */}
      <div className="kpi-grid">
        {kpiData.map((kpi) => (
          <div className="kpi-card" key={kpi.id}>
            <div className="kpi-top">
              <div className="kpi-label">{kpi.label}</div>
              <div className={`kpi-icon ${kpi.color}`}><i className={`fas ${kpi.icon}`}></i></div>
            </div>
            <div className="kpi-value">{kpi.value}</div>
            <div className={`kpi-delta ${kpi.positive ? 'positive' : 'negative'}`}>
              <i className={`fas fa-arrow-${kpi.positive ? 'up' : 'down'}`}></i> {kpi.delta} vs last period
            </div>
            <div className="kpi-sparkline">
              <Sparkline data={kpi.sparkData} color={kpi.sparkColor} id={kpi.id} />
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="charts-row">
        <div className="chart-card chart-lg">
          <div className="chart-header">
            <div>
              <div className="chart-title">Revenue vs Ad Spend</div>
              <div className="chart-subtitle">Daily performance overview</div>
            </div>
            <div className="chart-controls">
              {['7D','30D','90D','YTD'].map(p => (
                <button
                  key={p}
                  className={`chart-btn${chartPeriod === p ? ' active' : ''}`}
                  onClick={() => dispatch(setChartPeriod({ page: 'dashboard', period: p }))}
                >{p}</button>
              ))}
            </div>
          </div>
          <div style={{ height: 260 }}><RevenueChart /></div>
        </div>

        <div className="chart-card chart-sm">
          <div className="chart-header">
            <div>
              <div className="chart-title">Campaign Types</div>
              <div className="chart-subtitle">Spend distribution</div>
            </div>
          </div>
          <div style={{ height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <DonutChart />
          </div>
          <div className="donut-legend">
            <div className="legend-item"><span className="dot" style={{ background: '#6366f1' }}></span>Sponsored Products <strong>54%</strong></div>
            <div className="legend-item"><span className="dot" style={{ background: '#22d3ee' }}></span>Sponsored Brands <strong>28%</strong></div>
            <div className="legend-item"><span className="dot" style={{ background: '#f59e0b' }}></span>Sponsored Display <strong>18%</strong></div>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="bottom-row">
        {/* Top Campaigns Table */}
        <div className="table-card">
          <div className="card-header">
            <div className="card-title">Top Campaigns</div>
            <a href="#" className="card-link" onClick={(e) => { e.preventDefault(); dispatch(navigateTo('campaigns')); }}>View All →</a>
          </div>
          <table className="data-table">
            <thead>
              <tr><th>Campaign</th><th>Type</th><th>Spend</th><th>Revenue</th><th>ACoS</th><th>Status</th></tr>
            </thead>
            <tbody>
              {topCampaigns.map(c => (
                <tr key={c.id}>
                  <td><div className="cell-name">{c.name}</div></td>
                  <td><span className={`tag tag-${c.type.toLowerCase()}`}>{c.type}</span></td>
                  <td>${c.spend.toLocaleString()}</td>
                  <td>${c.revenue.toLocaleString()}</td>
                  <td>{acosBadge(c.acos)}</td>
                  <td><span className={`status-badge ${c.status}`}>{c.status.charAt(0).toUpperCase()+c.status.slice(1)}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* AI Recommendations */}
        <div className="recommend-card">
          <div className="card-header">
            <div className="card-title"><i className="fas fa-magic" style={{ color: '#6366f1', marginRight: 6 }}></i>AI Recommendations</div>
            <span className="rec-count">8 actions</span>
          </div>
          <div className="rec-list">
            {recommendations.map(rec => (
              <div key={rec.id} className={`rec-item rec-${rec.type}`}>
                <div className="rec-icon"><i className={`fas ${rec.icon}`}></i></div>
                <div className="rec-body">
                  <div className="rec-title">{rec.title}</div>
                  <div className="rec-desc">{rec.desc}</div>
                </div>
                <button className="rec-btn">{rec.action}</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
