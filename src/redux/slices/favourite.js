import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// Thunk
export const favouriteAction = createAsyncThunk(
  "favourite/getAllFavourites",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get("http://localhost:3000/favourite");
      return res.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// Slice
const favouriteSlice = createSlice({
  name: "favourite",
  initialState: {
    favourites: [],
    error: null,
    isLoading: false,
  },
  extraReducers: (builder) => {
    builder
      .addCase(favouriteAction.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(favouriteAction.fulfilled, (state, action) => {
        state.isLoading = false;
        state.favourites = action.payload;
      })
      .addCase(favouriteAction.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export default favouriteSlice.reducer;