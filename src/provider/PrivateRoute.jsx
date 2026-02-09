import React, { use } from 'react';
import { AuthContext } from './AuthProvider';
import { Navigate, useLocation } from 'react-router';
import Loading from '../pages/Loading';

const PrivateRoute = ({children}) => {
    // if -> user is logged in then allow them to visit the route
    const {user, loading} = use(AuthContext);

    const location = useLocation();
    // console.log(location)

    if(loading){
    return <Loading></Loading>
    }
  

    if(user && user?.email){
        return children;
    }

    else{
        return <Navigate state={location.pathname} to="/auth/login"></Navigate>
    }
    // else -> redirect them to login page
};

export default PrivateRoute;