import { createSlice } from "@reduxjs/toolkit";

const movieSlice = createSlice({
  name: "movies",
  initialState: {
    list: [],
    loading: false,
    error: "",
  },
  reducers: {
    getMovies: (state) => {
      state.loading = true;
      state.error = "";
    },
    getMoviesSuccess: (state, action) => {
      state.loading = false;
      state.list = action.payload;
    },
    getMoviesFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { getMovies, getMoviesSuccess, getMoviesFail } =
  movieSlice.actions;
export default movieSlice.reducer;
