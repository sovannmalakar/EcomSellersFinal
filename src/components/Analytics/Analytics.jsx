import React, { useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setChartPeriod } from '../../store/slices/uiSlice';
import { analyticsKpis } from '../../data/mockData';
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

const C = { primary:'#6366f1', cyan:'#22d3ee', amber:'#f59e0b', green:'#10b981' };

function SalesBreakdownChart() {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const months = ['Mar 14','Mar 17','Mar 20','Mar 23','Mar 26','Mar 29','Apr 1','Apr 4','Apr 7','Apr 10','Apr 11','Apr 12'];
    const chart = new Chart(ref.current, {
      type: 'bar',
      data: {
        labels: months,
        datasets: [
          { label: 'Ad Sales', data: [2800,3100,3400,2900,3600,3800,3200,3900,4100,3700,4200,4500],
            backgroundColor: C.primary+'99', borderRadius: 4, stack: 'stack0' },
          { label: 'Organic', data: [6200,6800,7100,6500,7400,7800,7200,8100,8400,7900,8600,9100],
            backgroundColor: C.cyan+'99', borderRadius: 4, stack: 'stack0' },
        ],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { position: 'top', align: 'end', labels: { usePointStyle: true, padding: 16, font: { size: 12 }, color: '#94a3b8' } },
          tooltip: { backgroundColor: '#1a1d2e', borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1,
            titleColor: '#f1f5f9', bodyColor: '#94a3b8', padding: 10 },
        },
        scales: {
          x: { stacked: true, grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { font: { size: 11 }, color: '#64748b' } },
          y: { stacked: true, grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { font: { size: 11 }, color: '#64748b', callback: v => '$'+v.toLocaleString() } },
        },
      },
    });
    return () => chart.destroy();
  }, []);
  return <canvas ref={ref} />;
}

function AcosChart() {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const chart = new Chart(ref.current, {
      type: 'line',
      data: {
        labels: ['Apr 1','Apr 4','Apr 7','Apr 10','Apr 13','Apr 16','Apr 19','Apr 22','Apr 25'],
        datasets: [
          { label: 'Actual ACoS', data: [28.5,27.2,26.8,25.1,24.6,23.8,22.9,22.4,22.1],
            borderColor: C.amber, backgroundColor: C.amber+'20', borderWidth: 2.5, fill: true, tension: 0.4, pointRadius: 4, pointBackgroundColor: C.amber },
          { label: 'Target ACoS', data: Array(9).fill(20), borderColor: C.green+'80',
            borderWidth: 1.5, borderDash: [6,4], fill: false, tension: 0, pointRadius: 0 },
        ],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top', align: 'end', labels: { usePointStyle: true, font: { size: 11 }, color: '#94a3b8' } },
          tooltip: { backgroundColor: '#1a1d2e', borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1,
            titleColor: '#f1f5f9', bodyColor: '#94a3b8', padding: 10 },
        },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { font: { size: 11 }, color: '#64748b' } },
          y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { font: { size: 11 }, color: '#64748b', callback: v => v+'%' } },
        },
      },
    });
    return () => chart.destroy();
  }, []);
  return <canvas ref={ref} />;
}

function SearchTermChart() {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const chart = new Chart(ref.current, {
      type: 'bar',
      data: {
        labels: ['wireless headphones','bluetooth earbuds','noise cancelling','gaming headset','sport earphones'],
        datasets: [
          { label: 'Revenue', data: [5600,4200,2900,1800,1200], backgroundColor: C.cyan+'99', borderRadius: 4 },
          { label: 'Spend', data: [1240,980,720,540,380], backgroundColor: C.primary+'99', borderRadius: 4 },
        ],
      },
      options: {
        indexAxis: 'y', responsive: true, maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { position: 'top', align: 'end', labels: { usePointStyle: true, font: { size: 11 }, color: '#94a3b8' } },
          tooltip: { backgroundColor: '#1a1d2e', borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1,
            titleColor: '#f1f5f9', bodyColor: '#94a3b8', padding: 10 },
        },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { font: { size: 11 }, color: '#64748b', callback: v => '$'+v } },
          y: { grid: { display: false }, ticks: { font: { size: 11 }, color: '#64748b' } },
        },
      },
    });
    return () => chart.destroy();
  }, []);
  return <canvas ref={ref} />;
}

function Heatmap() {
  const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const hours = Array.from({ length: 24 }, (_, i) => i);
  const cells = hours.flatMap(h => days.map(d => ({
    day: d, hour: h,
    intensity: Math.sin(h / 3 + days.indexOf(d)) * 0.3 + 0.5 + Math.random() * 0.2,
  })));

  return (
    <div className="heatmap-container">
      {days.map(d => (
        <div key={d} style={{ fontSize: 10, color: '#64748b', textAlign: 'center', padding: '2px 0', fontWeight: 600 }}>{d}</div>
      ))}
      {cells.map((c, i) => {
        const alpha = 0.1 + Math.min(c.intensity, 1) * 0.85;
        const hue = c.intensity > 0.6 ? '99,102,241' : c.intensity > 0.3 ? '245,158,11' : '16,185,129';
        return (
          <div
            key={i}
            className="heatmap-cell"
            style={{ background: `rgba(${hue}, ${alpha})` }}
            title={`${c.day} ${c.hour}:00 — ${(c.intensity * 100).toFixed(0)}% performance`}
          />
        );
      })}
    </div>
  );
}

const Analytics = () => {
  const dispatch = useDispatch();
  const chartPeriod = useSelector(s => s.ui.chartPeriod['analytics'] || '30D');

  return (
    <section className="page" id="page-analytics">
      <div className="page-header-row">
        <div>
          <h2 className="section-title">Analytics</h2>
          <p className="section-sub">Deep-dive into your advertising performance</p>
        </div>
        <div className="page-actions">
          <button className="btn-secondary"><i className="fas fa-download"></i> Export Report</button>
        </div>
      </div>

      <div className="analytics-kpi">
        {analyticsKpis.map(k => (
          <div className="a-kpi-card" key={k.label}>
            <div className="a-kpi-label">{k.label}</div>
            <div className="a-kpi-val">{k.value}</div>
            <div className={`a-kpi-change ${k.positive ? 'positive' : 'negative'}`}>{k.change}</div>
          </div>
        ))}
      </div>

      <div className="charts-row">
        <div className="chart-card chart-lg">
          <div className="chart-header">
            <div>
              <div className="chart-title">Sales Breakdown</div>
              <div className="chart-subtitle">Ad vs Organic over time</div>
            </div>
            <div className="chart-controls">
              {['30D','90D','YTD'].map(p => (
                <button key={p} className={`chart-btn${chartPeriod === p ? ' active' : ''}`}
                  onClick={() => dispatch(setChartPeriod({ page: 'analytics', period: p }))}>{p}</button>
              ))}
            </div>
          </div>
          <div style={{ height: 280 }}><SalesBreakdownChart /></div>
        </div>
        <div className="chart-card chart-sm">
          <div className="chart-header">
            <div>
              <div className="chart-title">ACoS Trend</div>
              <div className="chart-subtitle">Last 30 days</div>
            </div>
          </div>
          <div style={{ height: 280 }}><AcosChart /></div>
        </div>
      </div>

      <div className="charts-row" style={{ marginTop: 0 }}>
        <div className="chart-card" style={{ flex: 1 }}>
          <div className="chart-header">
            <div className="chart-title">Search Term Performance</div>
          </div>
          <div style={{ height: 240 }}><SearchTermChart /></div>
        </div>
        <div className="chart-card" style={{ flex: 1 }}>
          <div className="chart-header">
            <div className="chart-title">Hourly Performance Heatmap</div>
          </div>
          <Heatmap />
        </div>
      </div>
    </section>
  );
};

export default Analytics;
