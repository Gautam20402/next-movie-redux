'use client';
import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import { all } from 'redux-saga/effects';
import movieReducer from './slices/movieSlice';
import detailsReducer from './slices/detailsSlice';
import movieSaga from './sagas/movieSaga';
import detailsSaga from './sagas/detailsSaga';

function* rootSaga() {
  yield all([movieSaga(), detailsSaga()]);
}

const sagaMiddleware = createSagaMiddleware();

const store = configureStore({
  reducer: {
    movies: movieReducer,
    details: detailsReducer,
  },
  middleware: (getDefault) => getDefault({ thunk: false }).concat(sagaMiddleware),
});

sagaMiddleware.run(rootSaga);

export default store;
