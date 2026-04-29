import { configureStore } from '@reduxjs/toolkit';
import navigationReducer from './slices/navigationSlice';
import campaignsReducer from './slices/campaignsSlice';
import uiReducer from './slices/uiSlice';
import aiOptimizerReducer from './slices/aiOptimizerSlice';

export const store = configureStore({
  reducer: {
    navigation: navigationReducer,
    campaigns: campaignsReducer,
    ui: uiReducer,
    aiOptimizer: aiOptimizerReducer,
  },
});

export default store;
