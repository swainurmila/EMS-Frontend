import { all } from 'redux-saga/effects';
import { watchAuthSaga } from '../features/auth/authSaga';
import { watchCurrentLocationSaga } from '../features/location/locationSaga';

export default function* rootSaga() {
  yield all([
    watchAuthSaga(),
    watchCurrentLocationSaga(),
  ]);
}
