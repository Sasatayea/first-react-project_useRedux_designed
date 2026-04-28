import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// Using relative path for the new Vite API middleware
const API_URL = "/api/movies";

export const moviesAction = createAsyncThunk(
  "movies/getAllMovies",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get(API_URL);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
);

export const updateMovieAction = createAsyncThunk(
  "movies/updateMovie",
  async (movie, { rejectWithValue }) => {
    try {
      const res = await axios.put(`${API_URL}/${movie.id}`, movie);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const moviesSlice = createSlice({
  name: "movies",
  initialState: {
    movies: [],
    error: null,
    isLoading: false,
  },
  extraReducers: (builder) => {
    builder
      .addCase(moviesAction.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(moviesAction.fulfilled, (state, action) => {
        state.isLoading = false;
        state.movies = action.payload;
      })
      .addCase(moviesAction.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(updateMovieAction.fulfilled, (state, action) => {
        const index = state.movies.findIndex(m => String(m.id) === String(action.payload.id));
        if (index !== -1) {
          state.movies[index] = action.payload;
        }
      });
  },
});

export default moviesSlice.reducer;
