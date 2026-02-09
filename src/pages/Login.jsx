
import React, { use, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';


const Login = () => {
    const [error, setError] = useState("");

    const {signIn, setUser} = use(AuthContext);

    const location = useLocation();
    const navigate = useNavigate()
    const handleLogin = (e) => {
        e.preventDefault();
        // Handle login logic here
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;
        signIn(email, password).then(result => {
            const loggedUser = result.user;
            setUser(loggedUser);
            navigate(`${location.state? location.state : "/"}`)
        })
        .catch(error => {
             const errorCode = error.code;
                // const errorMessage = error.message;
                // alert(errorCode, errorMessage);
                setError(errorCode);
        })

    }
    return (
            <div className='flex justify-center min-h-screen items-center'>
                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
                <div className="card-body">
                    <h1 className="text-2xl font-bold text-center">Login your account</h1>
                    <form onSubmit={handleLogin} className="fieldset">
                        {/* Email */}
                    <label className="label">Email</label>
                    <input name='email' type="email" className="input" placeholder="Email" required/>
                    {/* Password */}
                    <label className="label">Password</label>
                    <input name='password' type="password" className="input" placeholder="Password" required/>
                    <div><a className="link link-hover">Forgot password?</a></div>

                    {
                        error && <p className='text-red-500 text-xs'>{error}</p>
                    }

                    <button type='submit' className="btn btn-neutral mt-4">Login</button>
                    <p className='font-semibold text-center pt-5'>Dont’t Have An Account ?   {" "}<Link className='text-secondary' to="/auth/register">Register</Link></p>
                    </form>
                </div>
                </div>
            </div>
    );
};

export default Login;