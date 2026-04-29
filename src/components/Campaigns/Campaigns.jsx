import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  setFilter, setSearch, toggleSelect, selectAll, clearSelection, toggleCampaignStatus,
  selectFilteredCampaigns
} from '../../store/slices/campaignsSlice';

function acosBadge(val) {
  const cls = val < 20 ? 'good' : val < 25 ? 'medium' : 'high';
  return <span className={`acos ${cls}`}>{val}%</span>;
}

const Campaigns = () => {
  const dispatch = useDispatch();
  const campaigns = useSelector(selectFilteredCampaigns);
  const selected = useSelector(s => s.campaigns.selectedIds);
  const search = useSelector(s => s.campaigns.search);
  const filter = useSelector(s => s.campaigns.filter);

  const allSelected = campaigns.length > 0 && campaigns.every(c => selected.includes(c.id));

  return (
    <section className="page" id="page-campaigns">
      <div className="page-header-row">
        <div>
          <h2 className="section-title">Campaigns</h2>
          <p className="section-sub">Manage and optimize your Amazon ad campaigns</p>
        </div>
        <div className="page-actions">
          <button className="btn-secondary"><i className="fas fa-download"></i> Export</button>
          <button className="btn-primary"><i className="fas fa-plus"></i> New Campaign</button>
        </div>
      </div>

      <div className="filter-bar">
        <div className="search-box">
          <i className="fas fa-search"></i>
          <input
            type="text"
            placeholder="Search campaigns…"
            value={search}
            onChange={e => dispatch(setSearch(e.target.value))}
          />
        </div>
        <select className="filter-select" value={filter.type} onChange={e => dispatch(setFilter({ type: e.target.value }))}>
          <option>All Types</option>
          <option>Sponsored Products</option>
          <option>Sponsored Brands</option>
          <option>Sponsored Display</option>
        </select>
        <select className="filter-select" value={filter.status} onChange={e => dispatch(setFilter({ status: e.target.value }))}>
          <option>All Statuses</option>
          <option>Enabled</option>
          <option>Paused</option>
        </select>
        <select className="filter-select" value={filter.sort} onChange={e => dispatch(setFilter({ sort: e.target.value }))}>
          <option>Sort: Spend ↓</option>
          <option>Sort: Revenue ↓</option>
          <option>Sort: ACoS ↓</option>
        </select>
      </div>

      <div className="table-card full">
        <table className="data-table">
          <thead>
            <tr>
              <th>
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={() => allSelected ? dispatch(clearSelection()) : dispatch(selectAll())}
                />
              </th>
              <th>Campaign Name</th><th>Type</th><th>Budget</th><th>Spend</th>
              <th>Revenue</th><th>Impressions</th><th>Clicks</th><th>CTR</th>
              <th>ACoS</th><th>ROAS</th><th>Status</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {campaigns.map(c => (
              <tr key={c.id}>
                <td>
                  <input
                    type="checkbox"
                    checked={selected.includes(c.id)}
                    onChange={() => dispatch(toggleSelect(c.id))}
                  />
                </td>
                <td><div className="cell-name">{c.name}</div></td>
                <td><span className={`tag tag-${c.type.toLowerCase()}`}>{c.type}</span></td>
                <td>${c.budget.toLocaleString()}</td>
                <td>${c.spend.toLocaleString()}</td>
                <td>${c.revenue.toLocaleString()}</td>
                <td>{c.imp}</td>
                <td>{c.clicks}</td>
                <td>{c.ctr}</td>
                <td>{acosBadge(c.acos)}</td>
                <td>{c.roas}x</td>
                <td>
                  <span
                    className={`status-badge ${c.status}`}
                    style={{ cursor: 'pointer' }}
                    onClick={() => dispatch(toggleCampaignStatus(c.id))}
                    title="Click to toggle"
                  >
                    {c.status.charAt(0).toUpperCase() + c.status.slice(1)}
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: 4 }}>
                    <button className="btn-icon-sm" title="Edit"><i className="fas fa-pen"></i></button>
                    <button
                      className="btn-icon-sm"
                      title="Toggle Status"
                      onClick={() => dispatch(toggleCampaignStatus(c.id))}
                    >
                      <i className={`fas fa-${c.status === 'enabled' ? 'pause' : 'play'}`}></i>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="pagination">
          <span className="page-info">Showing 1–{campaigns.length} of {campaigns.length} campaigns</span>
          <div className="page-btns">
            <button className="page-btn"><i className="fas fa-chevron-left"></i></button>
            <button className="page-btn active">1</button>
            <button className="page-btn"><i className="fas fa-chevron-right"></i></button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Campaigns;
