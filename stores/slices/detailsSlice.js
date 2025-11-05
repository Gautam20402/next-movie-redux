import { createSlice } from "@reduxjs/toolkit";

const detailsSlice = createSlice({
  name: "details",
  initialState: {
    movie: null,
    loading: false,
    error: "",
  },
  reducers: {
    getMovieDetails: (state) => {
      state.loading = true;
      state.error = "";
    },
    getMovieDetailsSuccess: (state, action) => {
      state.loading = false;
      state.movie = action.payload;
    },
    getMovieDetailsFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { getMovieDetails, getMovieDetailsSuccess, getMovieDetailsFail } =
  detailsSlice.actions;

export default detailsSlice.reducer;
