import PropTypes from 'prop-types';
import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { Container } from "reactstrap";
import withRouter from './withRouter';



import Header from "./Header";
// import Breadcrumb from "../../components/Common/Breadcrumb";
import Footer from "./Footer";
import Navbar from "./Navbar";

// import { useDispatch } from "react-redux";
// import { createSelector } from "reselect";
import { useLocation } from 'react-router-dom';

const Layout = (props) => {
  // const dispatch = useDispatch();

  const pathName = useLocation();

  useEffect(() => {
    const title = pathName.pathname;
    let currentage = title.charAt(1).toUpperCase() + title.slice(2);

    document.title =
      currentage + " | Eventto - Your Go -To Platform for Event Planning! Find, Book, and Manage Events Effortlessly Anywhere in India with Eventto Online Event Management.";
  }, [pathName.pathname]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);



  const [isMenuOpened, setIsMenuOpened] = useState(false);
  const openMenu = () => {
    setIsMenuOpened(!isMenuOpened);
  };


  return (
    <React.Fragment>


      <div id="layout-wrapper">
        <header id="page-topbar">
          <Header />
          <div className="top-navigation">
            <div className="page-title-content">
              {/* <Container fluid>
                  <Breadcrumb />
                </Container> */}
            </div>
            <Navbar menuOpen={isMenuOpened} />
          </div>
        </header>
        <div className="main-content">
          <div className="page-content">
            <Container fluid className='p-0'>
              {props.children}
            </Container>
            <Footer />
          </div>
        </div>
      </div>
      {/* {props.showRightSidebar ? <Rightbar /> : null} */}
    </React.Fragment>
  )
}


Layout.propTypes = {
  changeLayout: PropTypes.func,
  changeLayoutWidth: PropTypes.func,
  changeTopbarTheme: PropTypes.func,
  changeMode: PropTypes.func,
  children: PropTypes.object,
  isPreloader: PropTypes.any,
  layoutWidth: PropTypes.any,
  location: PropTypes.object,
  showRightSidebar: PropTypes.any,
  topbarTheme: PropTypes.any
}

const mapStatetoProps = state => {
  return {
    Layout,
  }
}
export default connect(mapStatetoProps)(withRouter(Layout))
