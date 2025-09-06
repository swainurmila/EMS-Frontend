// import React, { useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { TextField, Button, CircularProgress, Box, IconButton, Typography } from '@mui/material';
// import { useTranslation } from 'react-i18next';
// import { Formik, Form, Field } from 'formik';
// import { loginSchema } from '../../utils/validationSchema';
// import { loginRequest } from '../../features/auth/authSlice';
// import LanguageSwitcher from '../../components/LanguageSwitcher';
// import { useNavigate } from 'react-router-dom';
// import { Facebook, Twitter, Google, LinkedIn } from '@mui/icons-material';
// import logo from '../../assets/images/logo-sm.png';
// import loginImg from '../../assets/images/login-img.png';

// import './login.css';

// const Login = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const { loading, error, isAuthenticated } = useSelector((state) => state.auth);
//   const { t } = useTranslation();



//   const handleSubmit = (values) => {
//     dispatch(loginRequest(values));
//   };

//   useEffect(() => {
//     if (isAuthenticated) {
//       navigate("/home");
//     }
//   }, [isAuthenticated, navigate]);

//   return (
//     <React.Fragment>
//       <div className="login-14">
//         <div className="cube"></div>
//         <div className="cube"></div>
//         <div className="cube"></div>
//         <div className="cube"></div>
//         <div className="cube"></div>
//         <div className="container">
//           <div className="row">
//             {/* <div className="col-lg-12 ">
//               <LanguageSwitcher />
//             </div> */}
//             <div className="col-lg-6">
//               <div className="form-section">
//                 <div className="form-inner">

//                   <div className="details">
//                     <img className='logo' src={logo} alt="logo" />
//                     <div>
//                       <h2>{t('login')}</h2>
//                       <h3>{t('logintext')}</h3>
//                     </div>

//                     <Formik
//                       initialValues={{ mobile_no: '', email: '', password: '' }}
//                       validationSchema={loginSchema(t)}
//                       onSubmit={handleSubmit}
//                     >
//                       {({ errors, touched }) => (
//                         <Form>

//                         <Field type="number" label="Enter Mobile No." name="mobile_no" fullWidth margin="normal" 
//                         error={touched.mobile_no && Boolean(error.mobile_no)}
//                         helperText={touched.mobile_no && error.mobile_no} />


//                           <Field as={TextField} label={t('email')} name="email" fullWidth margin="normal"
//                             error={touched.email && Boolean(errors.email)}
//                             helperText={touched.email && errors.email} />

//                           <Field type="password" as={TextField} label={t('password')} name="password" fullWidth margin="normal"
//                             error={touched.password && Boolean(errors.password)}
//                             helperText={touched.password && errors.password} />

//                           {error && <p style={{ color: 'red' }}>{error}</p>}

//                           <Box sx={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
//                             <Button type="submit" variant="contained" disabled={loading} fullWidth>
//                               {loading ? <CircularProgress size={24} /> : t('login')}
//                             </Button>
//                           </Box>


//                           <Box className="social-list" display="flex" flexDirection="column" alignItems="center">
//                             <Typography variant="body1">Or Login With</Typography>
//                             <Box display="flex" gap={2} mt={1}>
//                               <IconButton className="facebook-bg" color="primary">
//                                 <Facebook />
//                               </IconButton>
//                               <IconButton className="twitter-bg" sx={{ color: '#1DA1F2' }}>
//                                 <Twitter />
//                               </IconButton>
//                               <IconButton className="google-bg" sx={{ color: '#DB4437' }}>
//                                 <Google />
//                               </IconButton>
//                               <IconButton className="linkedin-bg" sx={{ color: '#0077B5' }}>
//                                 <LinkedIn />
//                               </IconButton>
//                             </Box>
//                           </Box>
//                         </Form>
//                       )}
//                     </Formik>

//                   </div>
//                   <p>Don't have an account? <a href="register-14.html" className="thembo"> Register here</a></p>
//                 </div>
//               </div>
//             </div>
//             <div className="col-lg-6">
//               <div className="image-section">
//                 <img className="login-right-img" src={loginImg} alt="login right image" />
//               </div>
//             </div>

//           </div>
//         </div>
//       </div>
//     </React.Fragment>
//   );
// };

// export default Login;


import React, { useState, useEffect } from "react";
import {
  TextField,
  Button,
  CircularProgress,
  Box,
  IconButton,
  Typography,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import { Formik, Form, Field } from "formik";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/images/logo-sm.png";
import loginImg from "../../assets/images/login-img.png";
import "./login.css";

const Login = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [timer, setTimer] = useState(30);
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [otpMatched, setOtpMatched] = useState(false);
  const [showDetailsForm, setShowDetailsForm] = useState(false);
  const [otpTimer, setOtpTimer] = useState(null);
  const [otpMessageTimer, setOtpMessageTimer] = useState(null);

  // Function to handle sending OTP
  const handleSendOtp = () => {
    setOtpSent(true);
    setTimer(30);
    startOtpTimer();
  };

  // Function to handle OTP verification
  const handleVerifyOtp = () => {
    if (otp.join("") === "1234") { // Assuming '1234' as a test OTP
      setOtpMatched(true);
      clearTimeout(otpTimer);
      startOtpMessageTimer();
    } else {
      alert("Invalid OTP");
    }
  };

  // Timer for OTP input
  const startOtpTimer = () => {
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev === 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    setOtpTimer(interval);
  };

  // Timer for OTP matched message
  const startOtpMessageTimer = () => {
    setTimeout(() => {
      setShowDetailsForm(true);
    }, 100);
  };

  return (
    <div className="login-14">
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <div className="form-section">
              <div className="form-inner">
                <div className="details">
                  <img className="logo" src={logo} alt="logo" />
                  <h2>{t("login")}</h2>
                  {!otpSent ? (
                    <Box display="flex" alignItems="center" gap={1}>
                      <Typography variant="h6">+91</Typography>
                      <TextField
                        label="Enter Mobile No."
                        name="mobile_no"
                        fullWidth
                        margin="normal"
                      />
                      <Button variant="contained" onClick={handleSendOtp}>
                        Send OTP
                      </Button>
                    </Box>
                  ) : !otpMatched ? (
                    <>
                      <Typography variant="h6">Enter OTP</Typography>
                      <Box display="flex" justifyContent="center" gap={1}>
                        {otp.map((val, index) => (
                          <TextField
                            key={index}
                            value={val}
                            onChange={(e) => {
                              const newOtp = [...otp];
                              newOtp[index] = e.target.value;
                              setOtp(newOtp);
                            }}
                            inputProps={{ maxLength: 1 }}
                            variant="outlined"
                            sx={{ width: 40, textAlign: "center" }}
                          />
                        ))}
                      </Box>
                      <Box mt={2}>
                        {timer > 0 ? (
                          <Typography>Time left: {timer}s</Typography>
                        ) : (
                          <Button variant="contained" onClick={handleSendOtp}>
                            Re-send OTP
                          </Button>
                        )}
                      </Box>
                      <Button variant="contained" onClick={handleVerifyOtp}>
                        Verify OTP
                      </Button>
                    </>
                  ) : !showDetailsForm ? (
                    <Typography variant="h6" color="green">
                      OTP Matched! Redirecting in 15s...
                    </Typography>
                  ) : (
                    <Formik
                      initialValues={{ name: "", email: "", address: "" }}
                      onSubmit={(values) => {
                        console.log(values);
                        navigate("/home");
                      }}
                    >
                      {({ errors, touched }) => (
                        <Form>
                          <Field
                            as={TextField}
                            label="Name"
                            name="name"
                            fullWidth
                            margin="normal"
                          />
                          <Field
                            as={TextField}
                            label="Email"
                            name="email"
                            fullWidth
                            margin="normal"
                          />
                          <Field
                            as={TextField}
                            label="Address"
                            name="address"
                            fullWidth
                            margin="normal"
                          />
                          <Button type="submit" variant="contained" fullWidth>
                            Submit
                          </Button>
                        </Form>
                      )}
                    </Formik>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="image-section">
              <img
                className="login-right-img"
                src={loginImg}
                alt="login right image"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
