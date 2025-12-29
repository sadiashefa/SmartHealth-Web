import React from 'react';
import LoginForm from '../components/auth/LoginForm';
import './Login.css'; // Assuming you will create a CSS file for styling

const Login = () => {
    return (
        <div className="login-container">
            <h2>Login to Your Account</h2>
            <LoginForm />
        </div>
    );
};

export default Login;