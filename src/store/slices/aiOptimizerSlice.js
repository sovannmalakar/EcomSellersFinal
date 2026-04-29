import { createSlice } from '@reduxjs/toolkit';
import { aiActionsData } from '../../data/mockData';

const aiOptimizerSlice = createSlice({
  name: 'aiOptimizer',
  initialState: {
    actions: aiActionsData,
    automationRules: [
      { id: 1, name: 'Auto Bid Adjustment', desc: 'Adjust bids every 6h if ACoS > 25%', runs: 14, enabled: true },
      { id: 2, name: 'Budget Pacing', desc: 'Prevent budget depletion before 6 PM', runs: 8, enabled: true },
      { id: 3, name: 'Keyword Harvesting', desc: 'Move search terms with 5+ orders to exact', runs: 3, enabled: false },
      { id: 4, name: 'Negative Keyword Auto-Add', desc: 'Auto-negate terms with 0 conversions & CPC > $2', runs: 21, enabled: true },
    ],
    aiScore: 78,
    scoreBreakdown: [
      { label: 'Bid Efficiency', score: 85, color: '#6366f1' },
      { label: 'Keyword Coverage', score: 72, color: '#22d3ee' },
      { label: 'Budget Allocation', score: 68, color: '#f59e0b' },
      { label: 'Negative Keywords', score: 90, color: '#10b981' },
      { label: 'Ad Copy Quality', score: 75, color: '#ec4899' },
    ],
  },
  reducers: {
    applyAction: (state, action) => {
      state.actions = state.actions.filter((a) => a.id !== action.payload);
    },
    dismissAction: (state, action) => {
      state.actions = state.actions.filter((a) => a.id !== action.payload);
    },
    dismissAllActions: (state) => {
      state.actions = [];
    },
    toggleRule: (state, action) => {
      const rule = state.automationRules.find((r) => r.id === action.payload);
      if (rule) rule.enabled = !rule.enabled;
    },
  },
});

export const { applyAction, dismissAction, dismissAllActions, toggleRule } = aiOptimizerSlice.actions;
export const selectAiActions = (state) => state.aiOptimizer.actions;
export const selectAiScore = (state) => state.aiOptimizer.aiScore;
export const selectScoreBreakdown = (state) => state.aiOptimizer.scoreBreakdown;
export const selectAutomationRules = (state) => state.aiOptimizer.automationRules;
export default aiOptimizerSlice.reducer;
