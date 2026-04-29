# SellerMate AI — React + Redux

Amazon Advertising Intelligence Dashboard converted from vanilla HTML/CSS/JS to **React 18 + Redux Toolkit**.

## 🗂 Project Structure

```
src/
├── store/
│   ├── index.js                    # Redux store configuration
│   └── slices/
│       ├── navigationSlice.js      # Page routing + sidebar state
│       ├── campaignsSlice.js       # Campaign data, filters, search, status toggle
│       ├── uiSlice.js              # AI banner, chart periods, notifications
│       └── aiOptimizerSlice.js     # AI actions, automation rules, score data
├── data/
│   └── mockData.js                 # All static mock data
├── components/
│   ├── Layout/
│   │   ├── Sidebar.jsx             # Nav sidebar (Redux-connected)
│   │   └── Topbar.jsx              # Header bar (Redux-connected)
│   ├── Dashboard/Dashboard.jsx     # KPI cards, sparklines, charts, recommendations
│   ├── Campaigns/Campaigns.jsx     # Filterable/searchable table, toggle status
│   ├── Products/Products.jsx       # Product grid
│   ├── Analytics/Analytics.jsx     # 4 charts + heatmap
│   ├── Keywords/Keywords.jsx       # Quality pips, keyword table
│   ├── AIOptimizer/AIOptimizer.jsx # Score gauge, automation rules, AI actions
│   ├── Reports/Reports.jsx         # Report cards
│   └── Common/PlaceholderPage.jsx  # Stub for Bid Manager / Integrations / Settings
├── App.jsx                         # Root — Redux page router
├── index.js                        # Entry point with Provider
└── index.css                       # Full design system CSS
```

## 🚀 Getting Started

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000)

## 🏗 Build for Production

```bash
npm run build
```

## ⚡ Redux State Shape

```js
{
  navigation: { currentPage, sidebarOpen, pageTitles },
  campaigns:  { items, filter, search, selectedIds },
  ui:         { aiBannerVisible, notifications, chartPeriod },
  aiOptimizer:{ actions, automationRules, aiScore, scoreBreakdown }
}
```

## 🛠 Key Redux Features

| Feature | Slice | Action |
|---|---|---|
| Page navigation | navigationSlice | `navigateTo(pageId)` |
| Sidebar toggle | navigationSlice | `toggleSidebar()` |
| Dismiss AI banner | uiSlice | `dismissAiBanner()` |
| Chart period switch | uiSlice | `setChartPeriod({page, period})` |
| Campaign filter/search | campaignsSlice | `setFilter()`, `setSearch()` |
| Toggle campaign status | campaignsSlice | `toggleCampaignStatus(id)` |
| Apply AI action | aiOptimizerSlice | `applyAction(id)` |
| Toggle automation rule | aiOptimizerSlice | `toggleRule(id)` |

## 📦 Dependencies

- `react` + `react-dom` ^18
- `@reduxjs/toolkit` ^2
- `react-redux` ^9
- `chart.js` ^4
- `react-chartjs-2` ^5
