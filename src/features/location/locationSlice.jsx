import { createSlice } from "@reduxjs/toolkit";


const city = localStorage.getItem("city");
const initialState = {
  lat: "",
  lng: "",
  city: city ? city : "Select your region",
  loading: false,
  error: null,
};

const locationSlice = createSlice({
  name: "current_location",
  initialState,
  reducers: {
    userLocation(state) {
      state.loading = true;
    },
    currentLocation(state, action) {
      console.log("action", action);

      state.city = action.payload.city;
      state.lat = action.payload.lat;
      state.lng = action.payload.lng;
      state.loading = false;
      state.error = null;
      localStorage.setItem('city', state.city);
    },
    currentLocationFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    }
  },
});

export const { userLocation, currentLocation, currentLocationFailure } = locationSlice.actions;

export default locationSlice.reducer;
