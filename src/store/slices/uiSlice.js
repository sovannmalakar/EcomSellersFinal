import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    aiBannerVisible: true,
    notifications: 3,
    dateRange: 'Apr 1 – Apr 12, 2026',
    marketplace: 'Amazon US',
    chartPeriod: { dashboard: '7D', analytics: '30D' },
  },
  reducers: {
    dismissAiBanner: (state) => {
      state.aiBannerVisible = false;
    },
    setChartPeriod: (state, action) => {
      const { page, period } = action.payload;
      state.chartPeriod[page] = period;
    },
    clearNotifications: (state) => {
      state.notifications = 0;
    },
  },
});

export const { dismissAiBanner, setChartPeriod, clearNotifications } = uiSlice.actions;
export const selectAiBannerVisible = (state) => state.ui.aiBannerVisible;
export const selectChartPeriod = (page) => (state) => state.ui.chartPeriod[page] || '7D';
export default uiSlice.reducer;
