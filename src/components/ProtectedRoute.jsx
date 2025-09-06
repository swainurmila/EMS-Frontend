import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import Layout from '../Layout';

const ProtectedRoute = ({ element, ...rest }) => {
  const { access_token, isAuthenticated } = useSelector((state) => state.auth);

  // Check if the user is authenticated and has an access token
  if (!access_token || !isAuthenticated) {
    return <Navigate to="/login" replace />;
  }


  return <Layout>{element}</Layout>;
};

export default ProtectedRoute;
