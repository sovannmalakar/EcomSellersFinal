import React, { useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  applyAction, dismissAction, dismissAllActions, toggleRule,
  selectAiActions, selectAiScore, selectScoreBreakdown, selectAutomationRules,
} from '../../store/slices/aiOptimizerSlice';

function ScoreGauge({ score }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const cx = 90, cy = 90, r = 72;
    const start = Math.PI * 0.75;
    const end = Math.PI * 2.25;
    const fill = start + (end - start) * (score / 100);
    ctx.clearRect(0, 0, 180, 180);
    ctx.beginPath();
    ctx.arc(cx, cy, r, start, end);
    ctx.strokeStyle = 'rgba(255,255,255,0.07)';
    ctx.lineWidth = 12;
    ctx.lineCap = 'round';
    ctx.stroke();
    const g = ctx.createLinearGradient(cx - r, cy, cx + r, cy);
    g.addColorStop(0, '#f59e0b');
    g.addColorStop(0.5, '#6366f1');
    g.addColorStop(1, '#22d3ee');
    ctx.beginPath();
    ctx.arc(cx, cy, r, start, fill);
    ctx.strokeStyle = g;
    ctx.lineWidth = 12;
    ctx.lineCap = 'round';
    ctx.stroke();
  }, [score]);
  return (
    <div className="score-ring">
      <canvas ref={ref} width={180} height={180} id="scoreGauge" />
      <div className="score-center">
        <div className="score-num">{score}</div>
        <div className="score-label">AI Score</div>
      </div>
    </div>
  );
}

const AIOptimizer = () => {
  const dispatch = useDispatch();
  const actions = useSelector(selectAiActions);
  const score = useSelector(selectAiScore);
  const breakdown = useSelector(selectScoreBreakdown);
  const rules = useSelector(selectAutomationRules);

  return (
    <section className="page" id="page-ai-optimizer">
      <div className="page-header-row">
        <div>
          <h2 className="section-title">AI Optimizer</h2>
          <p className="section-sub">Let AI automatically optimize your campaigns for maximum ROI</p>
        </div>
        <div className="page-actions">
          <button className="btn-primary pulse-btn"><i className="fas fa-robot"></i> Run Full AI Audit</button>
        </div>
      </div>

      <div className="ai-score-section">
        <div className="ai-score-card">
          <ScoreGauge score={score} />
          <div className="score-breakdown">
            {breakdown.map(item => (
              <div className="score-item" key={item.label}>
                <span>{item.label}</span>
                <div className="score-bar">
                  <div style={{ width: `${item.score}%`, background: item.color }}></div>
                </div>
                <span>{item.score}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="automation-card">
          <div className="card-header">
            <div className="card-title">Automation Rules</div>
            <button className="btn-primary btn-sm"><i className="fas fa-plus"></i> Add Rule</button>
          </div>
          <div className="rule-list">
            {rules.map(rule => (
              <div className="rule-item" key={rule.id}>
                <div className="rule-info">
                  <div className="rule-name">{rule.name}</div>
                  <div className="rule-desc">{rule.desc}</div>
                </div>
                <div className="rule-meta">
                  <span className="rule-runs">Ran {rule.runs}x</span>
                </div>
                <label className="toggle">
                  <input
                    type="checkbox"
                    checked={rule.enabled}
                    onChange={() => dispatch(toggleRule(rule.id))}
                  />
                  <span className="slider"></span>
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="table-card full" style={{ marginTop: 24 }}>
        <div className="card-header">
          <div className="card-title">
            Pending AI Actions <span className="badge badge-orange">{actions.length}</span>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn-secondary btn-sm" onClick={() => dispatch(dismissAllActions())}>Dismiss All</button>
            <button className="btn-primary btn-sm" onClick={() => actions.forEach(a => dispatch(applyAction(a.id)))}>Apply All</button>
          </div>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th><input type="checkbox" /></th>
              <th>Action</th><th>Campaign</th><th>Current</th>
              <th>Suggested</th><th>Est. Impact</th><th>Confidence</th><th>Apply</th>
            </tr>
          </thead>
          <tbody>
            {actions.map(a => (
              <tr key={a.id}>
                <td><input type="checkbox" /></td>
                <td><strong style={{ color: '#f1f5f9' }}>{a.action}</strong></td>
                <td>{a.campaign}</td>
                <td>{a.current}</td>
                <td style={{ color: '#22d3ee', fontWeight: 600 }}>{a.suggested}</td>
                <td style={{ color: '#10b981', fontWeight: 600 }}>{a.impact}</td>
                <td>
                  <div className="confidence-bar">
                    <div className="conf-track">
                      <div className="conf-fill" style={{ width: `${a.conf}%`, background: a.confColor }}></div>
                    </div>
                    <span style={{ color: a.confColor }}>{a.conf}%</span>
                  </div>
                </td>
                <td>
                  <button className="btn-primary btn-sm" onClick={() => dispatch(applyAction(a.id))}>Apply</button>
                </td>
              </tr>
            ))}
            {actions.length === 0 && (
              <tr>
                <td colSpan={8} style={{ textAlign: 'center', color: '#64748b', padding: '24px' }}>
                  <i className="fas fa-check-circle" style={{ color: '#10b981', marginRight: 8 }}></i>
                  All actions have been applied or dismissed.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default AIOptimizer;
