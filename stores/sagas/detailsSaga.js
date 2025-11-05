import { call, put, takeLatest } from "redux-saga/effects";
import {
  getMovieDetails,
  getMovieDetailsSuccess,
  getMovieDetailsFail,
} from "../slices/detailsSlice";

const API_KEY = "e03e0506";

function fetchMovieDetailsApi(id) {
  return fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`)
    .then((res) => res.json())
    .then((data) => {
      if (data.Response === "False") throw new Error(data.Error);
      return data;
    });
}

function* fetchMovieDetails(action) {
  try {
    const movie = yield call(fetchMovieDetailsApi, action.payload);
    yield put(getMovieDetailsSuccess(movie));
  } catch (e) {
    yield put(getMovieDetailsFail(e.message));
  }
}

export default function* detailsSaga() {
  yield takeLatest(getMovieDetails.type, fetchMovieDetails);
}
