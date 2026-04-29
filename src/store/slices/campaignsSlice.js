import { createSlice } from '@reduxjs/toolkit';
import { campaignData } from '../../data/mockData';

const campaignsSlice = createSlice({
  name: 'campaigns',
  initialState: {
    items: campaignData,
    filter: { type: 'All Types', status: 'All Statuses', sort: 'Spend ↓' },
    search: '',
    selectedIds: [],
  },
  reducers: {
    setFilter: (state, action) => {
      state.filter = { ...state.filter, ...action.payload };
    },
    setSearch: (state, action) => {
      state.search = action.payload;
    },
    toggleSelect: (state, action) => {
      const id = action.payload;
      if (state.selectedIds.includes(id)) {
        state.selectedIds = state.selectedIds.filter((i) => i !== id);
      } else {
        state.selectedIds.push(id);
      }
    },
    selectAll: (state) => {
      state.selectedIds = state.items.map((c) => c.id);
    },
    clearSelection: (state) => {
      state.selectedIds = [];
    },
    toggleCampaignStatus: (state, action) => {
      const camp = state.items.find((c) => c.id === action.payload);
      if (camp) camp.status = camp.status === 'enabled' ? 'paused' : 'enabled';
    },
  },
});

export const { setFilter, setSearch, toggleSelect, selectAll, clearSelection, toggleCampaignStatus } = campaignsSlice.actions;

export const selectFilteredCampaigns = (state) => {
  let items = [...state.campaigns.items];
  const { filter, search } = state.campaigns;
  if (search) items = items.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()));
  if (filter.type !== 'All Types') {
    const typeMap = { 'Sponsored Products': 'SP', 'Sponsored Brands': 'SB', 'Sponsored Display': 'SD' };
    items = items.filter((c) => c.type === typeMap[filter.type]);
  }
  if (filter.status !== 'All Statuses') items = items.filter((c) => c.status === filter.status.toLowerCase());
  return items;
};

export default campaignsSlice.reducer;
