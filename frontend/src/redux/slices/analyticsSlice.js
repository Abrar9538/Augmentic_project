import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../services/api.js";

export const fetchAnalytics = createAsyncThunk("analytics/fetch", async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get("/analytics");
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Failed to load analytics");
  }
});

const initialStats = {
  totalTasks: 0,
  completedTasks: 0,
  pendingTasks: 0,
  inProgressTasks: 0,
  tasksCompletedToday: 0,
  categoryDistribution: {},
  mostActiveCategory: "None"
};

const analyticsSlice = createSlice({
  name: "analytics",
  initialState: {
    stats: initialStats,
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAnalytics.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAnalytics.fulfilled, (state, action) => {
        state.loading = false;
        state.stats = action.payload;
      })
      .addCase(fetchAnalytics.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export default analyticsSlice.reducer;
