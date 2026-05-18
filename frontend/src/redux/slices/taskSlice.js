import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../services/api.js";
import { sortByPriority } from "../../utils/priority.js";

export const fetchTasks = createAsyncThunk("tasks/fetch", async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get("/tasks");
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Failed to load tasks");
  }
});

export const createTask = createAsyncThunk("tasks/create", async (payload, { rejectWithValue }) => {
  try {
    const { data } = await api.post("/tasks", payload);
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Failed to create task");
  }
});

export const updateTask = createAsyncThunk("tasks/update", async ({ id, updates }, { rejectWithValue }) => {
  try {
    const { data } = await api.put(`/tasks/${id}`, updates);
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Failed to update task");
  }
});

export const updateTaskStatus = createAsyncThunk("tasks/status", async ({ id, status }, { rejectWithValue }) => {
  try {
    const { data } = await api.patch(`/tasks/${id}/status`, { status });
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Failed to update status");
  }
});

export const deleteTask = createAsyncThunk("tasks/delete", async (id, { rejectWithValue }) => {
  try {
    await api.delete(`/tasks/${id}`);
    return id;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Failed to delete task");
  }
});

const taskSlice = createSlice({
  name: "tasks",
  initialState: {
    items: [],
    loading: false,
    mutating: false,
    error: null
  },
  reducers: {
    syncTasksFromSocket: (state, action) => {
      state.items = sortByPriority(action.payload);
    },
    refreshPriorities: (state) => {
      state.items = sortByPriority(state.items);
    },
    clearTaskError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.items = sortByPriority(action.payload);
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addMatcher(
        (action) =>
          [createTask.pending.type, updateTask.pending.type, updateTaskStatus.pending.type, deleteTask.pending.type].includes(
            action.type
          ),
        (state) => {
          state.mutating = true;
          state.error = null;
        }
      )
      .addMatcher(
        (action) =>
          [
            createTask.fulfilled.type,
            updateTask.fulfilled.type,
            updateTaskStatus.fulfilled.type,
            deleteTask.fulfilled.type
          ].includes(action.type),
        (state) => {
          state.mutating = false;
        }
      )
      .addMatcher(
        (action) =>
          [createTask.rejected.type, updateTask.rejected.type, updateTaskStatus.rejected.type, deleteTask.rejected.type].includes(
            action.type
          ),
        (state, action) => {
          state.mutating = false;
          state.error = action.payload;
        }
      );
  }
});

export const { clearTaskError, refreshPriorities, syncTasksFromSocket } = taskSlice.actions;
export default taskSlice.reducer;
