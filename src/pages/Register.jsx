import React, { use, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';

const Register = () => {
    const [nameError, setNameError] = useState("");
    const {createUser, setUser, updateUser} = use(AuthContext);

    const navigate = useNavigate();


    const handleRegister = (e) => {
        
        e.preventDefault();
        // Handle registration logic here
        const name = e.target.name.value;

        if (name.length < 5) {
            setNameError("Name must be at least 5 characters long");
            return;
        }
        else {
            setNameError("");
        }

        const photoURL = e.target.photoURL.value;
        const email = e.target.email.value;
        const password = e.target.password.value;
        console.log(name, photoURL, email, password);

        createUser(email, password)
        .then(result => {
            const createdUser = result.user;
            console.log(createdUser);
            updateUser({displayName: name, photoURL: photoURL})
            .then(() => {
                setUser({...createdUser, displayName: name, photoURL: photoURL});
                    navigate("/");
                
            })
            .catch(error => {
                const errorCode = error.code;
                const errorMessage = error.message;
                alert(errorCode, errorMessage);
            })  
            
        })
        .catch(error => {
             const errorCode = error.code;
                const errorMessage = error.message;
                alert(errorCode, errorMessage);
        })
    }
    return (
            <div className='flex justify-center min-h-screen items-center'>
                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
                <div className="card-body">
                    <h1 className="text-2xl font-bold text-center">Register your account</h1>
                    <form onSubmit={handleRegister} className="fieldset">
                    {/* Name */}
                    <label className="label">Name</label>
                    <input name='name' type="text" className="input" placeholder="Name" required/>
                    {
                        nameError && <p className='text-red-500 text-xs'>{nameError}</p>
                    }
                    {/* Photo */}
                    <label className="label">Photo URL</label>
                    <input name='photoURL' type="text" className="input" placeholder="Photo URL" required/>
                    {/* Email */}
                    <label className="label">Email</label>
                    <input name='email' type="email" className="input" placeholder="Email" required />
                    {/* Password */}
                    <label className="label">Password</label>
                    <input name='password' type="password" className="input" placeholder="Password" required/>
                    
                    <button type='submit' className="btn btn-neutral mt-4">Register</button>
                    <p className='font-semibold text-center pt-5'>Already Have An Account ?   {" "}<Link className='text-secondary' to="/auth/login">Login</Link></p>
                    </form>
                </div>
                </div>
            </div>
    );
};

export default Register;