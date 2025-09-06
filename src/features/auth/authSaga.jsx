import { call, put, takeLatest } from "redux-saga/effects";
import { loginRequest, loginSuccess, loginFailure, logout } from "./authSlice";
import { APP_LOGIN } from "../../helpers/UrlHelper";
import { post } from "../../helpers/ApiHelper";

function* handleLogin(action) {
  try {
    const response = yield call(post, APP_LOGIN, action.payload);

    if (response?.status === true) {
      const { access_token } = response.data[0];
      yield put(loginSuccess({ access_token }));

    } else {
      yield put(loginFailure(response?.errors));
    }
  } catch (error) {
    yield put(loginFailure("Invalid username or password"));
  }
}
function* handleLogout() {
  try {
    localStorage.removeItem("auth_token");
    yield put(logout());
  } catch (error) {
    yield put(loginFailure("Please try again.."));
  }
}

// Watcher Saga
export function* watchAuthSaga() {
  yield takeLatest(loginRequest.type, handleLogin);
  yield takeLatest("logout", handleLogout);
}