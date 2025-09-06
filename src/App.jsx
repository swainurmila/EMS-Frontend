import React, { Suspense } from "react";
import { I18nextProvider } from 'react-i18next';
import { Provider } from 'react-redux';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import { store } from './app/store';
import ProtectedRoute from './components/ProtectedRoute';
import i18n from './i18n';
import Layout from './Layout/index';
import { authRoutes, userRoutes } from "./routes/allRoutes";

//Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// styles
import './assets/css/Footer.css';
import './assets/css/Navbar.css';
import './assets/css/style.css';

const App = () => {
  return (

    <React.Fragment>
      <Provider store={store}>
        <I18nextProvider i18n={i18n}>
          <BrowserRouter>
            <Suspense>
              <Routes>
                {/* Non-authenticated routes */}
                {authRoutes.map((route, idx) => (
                  <Route
                    key={idx}
                    path={route.path}
                    element={
                      <Layout>
                        {route.component}
                      </Layout>
                    }
                  />
                ))}

                {/* Authenticated routes */}
                {userRoutes.map((route, idx) => (
                  <Route
                    key={idx}
                    path={route.path}
                    element={<ProtectedRoute element={route.component} />}
                  />

                ))}
              </Routes>
            </Suspense>
          </BrowserRouter>
        </I18nextProvider>
      </Provider>

    </React.Fragment>
  );
}

export default App;