import React from 'react';
import SignupForm from '../components/auth/SignupForm';
import './Signup.css'; // Assuming you will create a CSS file for styling

const Signup = () => {
    return (
        <div className="signup-container">
            <h2>Sign Up</h2>
            <SignupForm />
        </div>
    );
};

export default Signup;