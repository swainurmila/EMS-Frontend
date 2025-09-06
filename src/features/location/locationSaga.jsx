import { call, put, takeLatest } from "redux-saga/effects";
import { currentLocation, currentLocationFailure, userLocation } from "./locationSlice";
import axios from "axios";


function* handleCurrentLocation(action) {

  try {
    const GOOGLE_API_KEY = "AIzaSyD5JOxR3Cms1MhE_P7h7y0z1JPv_focgHE";
    console.log("action.payload", action.payload);

    const { latitude, longitude } = action.payload;
    console.log(latitude, longitude);

    const response = yield call(
      axios.get,
      `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${GOOGLE_API_KEY}`
    );
    console.log(response);


    if (response.data.results.length > 0) {
      const data = {
        city: getCity(response.data.results),
        lat: latitude,
        lng: longitude,
      }
      console.log({ lat: latitude });
      yield put(currentLocation(data));
    } else {
      yield put(currentLocationFailure("Location not found."));
    }
  } catch (error) {
    yield put(currentLocationFailure("Failed to fetch location data."));
  }
}

const getCity = (results) => {
  for (const result of results) {
    for (const component of result.address_components) {
      if (component.types.includes("locality")) {
        return component.long_name;
      }
    }
  }
  return "Select your region";
};


// Watcher Saga
export function* watchCurrentLocationSaga() {
  yield takeLatest(userLocation.type, handleCurrentLocation);
}