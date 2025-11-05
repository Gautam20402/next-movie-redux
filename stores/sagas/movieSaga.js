
import { call, put, takeLatest } from 'redux-saga/effects';
import { getMovies, getMoviesSuccess, getMoviesFail } from '../slices/movieSlice';


const API_KEY = "e03e0506";

function fetchMoviesApi(query) {
  return fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`)
    .then((res) => res.json())
    .then((data) => {
      if (data.Response === "False") throw new Error(data.Error);
      return data.Search;
    });
}

function* fetchMovies(action) {
  try {
    const movies = yield call(fetchMoviesApi, action.payload);
    yield put(getMoviesSuccess(movies));
  } catch (e) {
    yield put(getMoviesFail(e.message));
  }
}

export default function* movieSaga() {
  yield takeLatest(getMovies.type, fetchMovies);
}
