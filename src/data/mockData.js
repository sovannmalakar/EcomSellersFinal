// ── MOCK DATA ─────────────────────────────────────────────────

export const kpiData = [
  { id: 'revenue', label: 'Total Revenue', value: '$124,580', delta: '+18.4%', positive: true, icon: 'fa-dollar-sign', color: 'kpi-green', sparkData: [9000,11000,10500,13000,12800,14200,16000,17500,15900,18400,17200,20100,18800,19400], sparkColor: '#10b981' },
  { id: 'spend', label: 'Ad Spend', value: '$8,240', delta: '+5.2%', positive: false, icon: 'fa-wallet', color: 'kpi-blue', sparkData: [700,820,780,900,860,940,1020,980,1050,1100,1050,1200,1150,1240], sparkColor: '#22d3ee' },
  { id: 'acos', label: 'ACoS', value: '22.4%', delta: '-3.1%', positive: true, icon: 'fa-percentage', color: 'kpi-orange', sparkData: [28,27.5,29,26,25,24,23.5,22,22.5,21.8,22.4,22,21.5,22.4], sparkColor: '#f59e0b' },
  { id: 'roas', label: 'ROAS', value: '4.47x', delta: '+12.3%', positive: true, icon: 'fa-chart-bar', color: 'kpi-purple', sparkData: [3.2,3.5,3.4,3.8,3.7,4.0,4.1,4.3,4.2,4.4,4.3,4.5,4.4,4.47], sparkColor: '#8b5cf6' },
  { id: 'orders', label: 'Total Orders', value: '3,812', delta: '+9.7%', positive: true, icon: 'fa-shopping-cart', color: 'kpi-teal', sparkData: [260,310,295,340,320,380,360,390,370,410,390,420,410,430], sparkColor: '#14b8a6' },
  { id: 'impressions', label: 'Impressions', value: '1.84M', delta: '+22.1%', positive: true, icon: 'fa-eye', color: 'kpi-pink', sparkData: [1.1,1.2,1.15,1.3,1.25,1.45,1.4,1.5,1.52,1.6,1.58,1.7,1.75,1.84], sparkColor: '#ec4899' },
];

export const campaignData = [
  { id: 1, name: 'Summer Sale SP', type: 'SP', budget: 3000, spend: 2140, revenue: 9800, imp: '284k', clicks: '2,840', ctr: '1.0%', acos: 21.8, roas: 4.58, status: 'enabled' },
  { id: 2, name: 'Brand Awareness SB', type: 'SB', budget: 2500, spend: 1850, revenue: 11200, imp: '520k', clicks: '3,120', ctr: '0.6%', acos: 16.5, roas: 6.05, status: 'enabled' },
  { id: 3, name: 'Retargeting SD', type: 'SD', budget: 1500, spend: 980, revenue: 4300, imp: '180k', clicks: '1,440', ctr: '0.8%', acos: 22.8, roas: 4.39, status: 'enabled' },
  { id: 4, name: 'Competitor Conquest', type: 'SP', budget: 2000, spend: 1420, revenue: 8950, imp: '198k', clicks: '2,100', ctr: '1.06%', acos: 15.9, roas: 6.30, status: 'paused' },
  { id: 5, name: 'Auto Discovery', type: 'SP', budget: 1000, spend: 760, revenue: 3200, imp: '96k', clicks: '1,080', ctr: '1.1%', acos: 23.8, roas: 4.21, status: 'enabled' },
  { id: 6, name: 'Prime Day Prep SB', type: 'SB', budget: 4000, spend: 3100, revenue: 14800, imp: '680k', clicks: '4,200', ctr: '0.62%', acos: 20.9, roas: 4.77, status: 'enabled' },
  { id: 7, name: 'ASIN Targeting', type: 'SD', budget: 1200, spend: 890, revenue: 3600, imp: '150k', clicks: '1,200', ctr: '0.8%', acos: 24.7, roas: 4.04, status: 'enabled' },
  { id: 8, name: 'Video Ads Brand', type: 'SB', budget: 1800, spend: 1240, revenue: 7800, imp: '340k', clicks: '2,560', ctr: '0.75%', acos: 15.9, roas: 6.29, status: 'enabled' },
  { id: 9, name: 'Cross-sell SP', type: 'SP', budget: 800, spend: 620, revenue: 2400, imp: '74k', clicks: '880', ctr: '1.19%', acos: 25.8, roas: 3.87, status: 'paused' },
  { id: 10, name: 'Seasonal Boost', type: 'SP', budget: 2200, spend: 1780, revenue: 8200, imp: '210k', clicks: '2,400', ctr: '1.14%', acos: 21.7, roas: 4.61, status: 'enabled' },
];

export const productData = [
  { id: 1, emoji: '🎧', asin: 'B0C1234567', name: 'Wireless Noise-Cancelling Headphones Pro X500', revenue: '$42,800', orders: 1240, acos: '18.2%', acosClass: 'good', rating: '4.6 ★' },
  { id: 2, emoji: '📱', asin: 'B0C2345678', name: 'Bluetooth Earbuds Lite Sport Edition', revenue: '$28,400', orders: 940, acos: '22.5%', acosClass: 'medium', rating: '4.4 ★' },
  { id: 3, emoji: '🖥️', asin: 'B0C3456789', name: 'Ultra-Wide Gaming Monitor 34" QHD', revenue: '$18,900', orders: 210, acos: '14.8%', acosClass: 'good', rating: '4.7 ★' },
  { id: 4, emoji: '⌨️', asin: 'B0C4567890', name: 'Mechanical Keyboard RGB Backlit TKL', revenue: '$15,200', orders: 580, acos: '26.1%', acosClass: 'high', rating: '4.5 ★' },
  { id: 5, emoji: '🖱️', asin: 'B0C5678901', name: 'Ergonomic Wireless Mouse Silent Click', revenue: '$11,400', orders: 720, acos: '20.3%', acosClass: 'medium', rating: '4.3 ★' },
  { id: 6, emoji: '🔋', asin: 'B0C6789012', name: 'Portable Charger 26800mAh USB-C Fast Charge', revenue: '$9,800', orders: 480, acos: '16.5%', acosClass: 'good', rating: '4.5 ★' },
  { id: 7, emoji: '💡', asin: 'B0C7890123', name: 'Smart LED Desk Lamp with Wireless Charging', revenue: '$8,200', orders: 320, acos: '29.4%', acosClass: 'high', rating: '4.2 ★' },
  { id: 8, emoji: '📷', asin: 'B0C8901234', name: 'Webcam 4K Auto-Focus with Ring Light', revenue: '$7,600', orders: 195, acos: '19.8%', acosClass: 'medium', rating: '4.4 ★' },
];

export const keywordData = [
  { id: 1, kw: 'wireless headphones', match: 'Exact', bid: '$1.42', spend: '$380', revenue: '$2,100', imp: '84k', clicks: '620', ctr: '0.74%', acos: '18.1%', acosClass: 'good', quality: 5 },
  { id: 2, kw: 'bluetooth earbuds', match: 'Phrase', bid: '$0.98', spend: '$290', revenue: '$1,580', imp: '62k', clicks: '480', ctr: '0.77%', acos: '18.4%', acosClass: 'good', quality: 4 },
  { id: 3, kw: 'noise cancelling headphones', match: 'Exact', bid: '$1.85', spend: '$410', revenue: '$1,400', imp: '45k', clicks: '340', ctr: '0.76%', acos: '29.3%', acosClass: 'high', quality: 3 },
  { id: 4, kw: 'gaming headset', match: 'Broad', bid: '$0.75', spend: '$160', revenue: '$520', imp: '38k', clicks: '280', ctr: '0.74%', acos: '30.8%', acosClass: 'high', quality: 2 },
  { id: 5, kw: 'sport earphones', match: 'Phrase', bid: '$0.62', spend: '$95', revenue: '$380', imp: '22k', clicks: '195', ctr: '0.89%', acos: '25.0%', acosClass: 'medium', quality: 3 },
  { id: 6, kw: 'headphones with mic', match: 'Exact', bid: '$1.10', spend: '$220', revenue: '$1,050', imp: '31k', clicks: '260', ctr: '0.84%', acos: '21.0%', acosClass: 'medium', quality: 4 },
  { id: 7, kw: 'over ear headphones', match: 'Broad', bid: '$0.88', spend: '$175', revenue: '$840', imp: '28k', clicks: '225', ctr: '0.80%', acos: '20.8%', acosClass: 'medium', quality: 3 },
  { id: 8, kw: 'true wireless earbuds', match: 'Exact', bid: '$1.35', spend: '$340', revenue: '$1,950', imp: '58k', clicks: '420', ctr: '0.72%', acos: '17.4%', acosClass: 'good', quality: 5 },
];

export const aiActionsData = [
  { id: 1, action: 'Reduce Bid', campaign: 'Summer Sale SP', keyword: 'gaming headset', current: '$0.75', suggested: '$0.48', impact: '-$80/mo ACoS', conf: 88, confColor: '#10b981' },
  { id: 2, action: 'Increase Budget', campaign: 'Brand Awareness SB', keyword: '—', current: '$2,500/d', suggested: '$3,000/d', impact: '+$3,200 revenue', conf: 92, confColor: '#6366f1' },
  { id: 3, action: 'Add Keyword', campaign: 'Summer Sale SP', keyword: 'wireless earphones', current: 'Not added', suggested: '$1.10 exact', impact: '+$1,400 revenue', conf: 79, confColor: '#22d3ee' },
  { id: 4, action: 'Negate Keyword', campaign: 'Auto Discovery', keyword: 'free headphones', current: 'Active', suggested: 'Negative exact', impact: '-$45/mo waste', conf: 96, confColor: '#10b981' },
  { id: 5, action: 'Pause Keyword', campaign: 'Competitor Conquest', keyword: 'cheap earbuds', current: '$0.55', suggested: 'Pause', impact: '-$120/mo loss', conf: 85, confColor: '#f59e0b' },
  { id: 6, action: 'Lower Bid', campaign: 'Summer Sale SP', keyword: 'noise cancelling', current: '$1.85', suggested: '$1.40', impact: '-$95/mo ACoS', conf: 81, confColor: '#10b981' },
  { id: 7, action: 'Add Negative', campaign: 'Auto Discovery', keyword: 'bluetooth speaker', current: 'Active', suggested: 'Negative broad', impact: '-$65/mo waste', conf: 93, confColor: '#10b981' },
  { id: 8, action: 'Increase Bid', campaign: 'Brand Awareness SB', keyword: 'true wireless', current: '$1.10', suggested: '$1.45', impact: '+$850 revenue', conf: 77, confColor: '#22d3ee' },
];

export const recommendations = [
  { id: 1, type: 'warn', icon: 'fa-exclamation-triangle', title: 'Reduce bids on 6 keywords', desc: 'ACoS > 35% in "Summer Sale SP" — projected savings $240/mo', action: 'Apply' },
  { id: 2, type: 'success', icon: 'fa-arrow-up', title: 'Increase budget — Brand Awareness', desc: 'Campaign losing impressions due to budget cap. +$500 est. +$3k revenue', action: 'Apply' },
  { id: 3, type: 'info', icon: 'fa-plus-circle', title: 'Add 14 new keywords', desc: 'High search volume, low competition opportunity detected', action: 'Review' },
  { id: 4, type: 'warn', icon: 'fa-ban', title: 'Negate 9 irrelevant terms', desc: 'Wasting spend on unrelated search terms — save $180/mo', action: 'Apply' },
];

export const topCampaigns = campaignData.slice(0, 5);

export const revenueChartData = {
  labels: ['Apr 5','Apr 6','Apr 7','Apr 8','Apr 9','Apr 10','Apr 11','Apr 12'],
  revenue: [14200,16800,13900,18400,17200,20100,15800,19400],
  spend: [980,1120,980,1240,1100,1350,1020,1240],
};

export const analyticsKpis = [
  { label: 'Total Sales', value: '$124,580', change: '▲ 18.4%', positive: true },
  { label: 'Ad Sales', value: '$36,760', change: '▲ 11.2%', positive: true },
  { label: 'Organic Sales', value: '$87,820', change: '▲ 22.1%', positive: true },
  { label: 'TACoS', value: '6.6%', change: '▼ 1.2%', positive: true },
];

export const kwStats = [
  { icon: 'fa-key', value: '1,248', label: 'Active Keywords' },
  { icon: 'fa-ban', value: '342', label: 'Negative Keywords' },
  { icon: 'fa-trophy', value: '89', label: 'Top Ranking (#1-3)' },
  { icon: 'fa-lightbulb', value: '14', label: 'New Opportunities' },
];
