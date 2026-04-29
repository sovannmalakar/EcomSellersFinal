import { createSlice } from '@reduxjs/toolkit';

const navigationSlice = createSlice({
  name: 'navigation',
  initialState: {
    currentPage: 'dashboard',
    sidebarOpen: true,
    pageTitles: {
      dashboard: 'Dashboard',
      campaigns: 'Campaigns',
      products: 'Products',
      analytics: 'Analytics',
      keywords: 'Keywords',
      'ai-optimizer': 'AI Optimizer',
      'bid-manager': 'Bid Manager',
      reports: 'Reports',
      integrations: 'Integrations',
      settings: 'Settings',
    },
  },
  reducers: {
    navigateTo: (state, action) => {
      state.currentPage = action.payload;
    },
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
  },
});

export const { navigateTo, toggleSidebar } = navigationSlice.actions;
export const selectCurrentPage = (state) => state.navigation.currentPage;
export const selectSidebarOpen = (state) => state.navigation.sidebarOpen;
export const selectPageTitle = (state) =>
  state.navigation.pageTitles[state.navigation.currentPage] || state.navigation.currentPage;
export default navigationSlice.reducer;
