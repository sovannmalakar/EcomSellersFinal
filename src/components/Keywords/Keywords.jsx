import React from 'react';
import { keywordData, kwStats } from '../../data/mockData';

function QualityPips({ score }) {
  return (
    <div className="quality-bar">
      {[1,2,3,4,5].map(i => {
        const filled = i <= score;
        const colorClass = filled ? (score >= 4 ? 'fill' : score >= 3 ? 'fill yellow' : 'fill red') : '';
        return <div key={i} className={`quality-pip ${colorClass}`} />;
      })}
    </div>
  );
}

const Keywords = () => (
  <section className="page" id="page-keywords">
    <div className="page-header-row">
      <div>
        <h2 className="section-title">Keywords</h2>
        <p className="section-sub">Discover, manage and optimize your keyword strategy</p>
      </div>
      <div className="page-actions">
        <button className="btn-secondary"><i className="fas fa-search"></i> Keyword Research</button>
        <button className="btn-primary"><i className="fas fa-plus"></i> Add Keywords</button>
      </div>
    </div>

    <div className="kw-stats-row">
      {kwStats.map(s => (
        <div className="kw-stat" key={s.label}>
          <i className={`fas ${s.icon}`}></i>
          <div>
            <div className="kw-stat-val">{s.value}</div>
            <div className="kw-stat-label">{s.label}</div>
          </div>
        </div>
      ))}
    </div>

    <div className="filter-bar">
      <div className="search-box"><i className="fas fa-search"></i><input type="text" placeholder="Search keywords…" /></div>
      <select className="filter-select"><option>All Match Types</option><option>Exact</option><option>Phrase</option><option>Broad</option></select>
      <select className="filter-select"><option>All Campaigns</option></select>
    </div>

    <div className="table-card full">
      <table className="data-table">
        <thead>
          <tr>
            <th>Keyword</th><th>Match Type</th><th>Bid</th><th>Spend</th>
            <th>Revenue</th><th>Impressions</th><th>Clicks</th><th>CTR</th>
            <th>ACoS</th><th>Quality</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {keywordData.map(k => (
            <tr key={k.id}>
              <td><strong style={{ color: '#f1f5f9' }}>{k.kw}</strong></td>
              <td><span className="tag tag-sp">{k.match}</span></td>
              <td>{k.bid}</td>
              <td>{k.spend}</td>
              <td>{k.revenue}</td>
              <td>{k.imp}</td>
              <td>{k.clicks}</td>
              <td>{k.ctr}</td>
              <td><span className={`acos ${k.acosClass}`}>{k.acos}</span></td>
              <td><QualityPips score={k.quality} /></td>
              <td>
                <div style={{ display: 'flex', gap: 4 }}>
                  <button className="btn-icon-sm" title="Edit Bid"><i className="fas fa-pen"></i></button>
                  <button className="btn-icon-sm" title="Negate"><i className="fas fa-ban"></i></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
);

export default Keywords;
