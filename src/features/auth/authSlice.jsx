import { createSlice } from "@reduxjs/toolkit";


const initialToken = localStorage.getItem("auth_token");

const initialState = {
  isAuthenticated: !!initialToken,
  access_token: initialToken,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginRequest(state) {
      state.loading = true;
      state.error = null;
    },
    loginSuccess(state, action) {
      state.isAuthenticated = true;
      state.access_token = action.payload.access_token;
      state.loading = false;
      state.error = null;
      localStorage.setItem("auth_token", action.payload.access_token);
    },
    loginFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    logout(state) {
      state.isAuthenticated = false;
      state.access_token = null;
      state.loading = false;
      state.error = null;
      localStorage.removeItem("auth_token");
    },
    setTokenExpired(state) {
      state.isAuthenticated = false;
      state.access_token = null;
    },
  },
});

export const { loginRequest, loginSuccess, loginFailure, logout, setTokenExpired } = authSlice.actions;

export default authSlice.reducer;
