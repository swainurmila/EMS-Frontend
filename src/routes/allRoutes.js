import React from "react"


// auth
import Login from "../pages/auth/Login"

// Home
import Home from "../pages/home/Home"

//Service
import ServiceDecoration from "../pages/Service"
import DecorationDetails from "../pages/decoration-details/DecorationDetails"


const userRoutes = [

  // {
  //   path: "/",
  //   exact: true,
  //   component: <Navigate to="/login" />,
  // },

]

const authRoutes = [
  // { path: "/logout", component: <Logout /> },
  { path: "/login", component: <Login /> },
  // { path: "/home", component: <Home /> },
  { path: "/", exact: true, component: <Home /> },
  { path: "/service-decoration", component: <ServiceDecoration /> },
  { path: "/decoration-details", component: <DecorationDetails /> },


]

export { authRoutes, userRoutes }

