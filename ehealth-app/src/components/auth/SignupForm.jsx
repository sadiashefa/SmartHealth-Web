import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { createUser } from '../../services/auth.service';
import FormInput from '../common/FormInput';
import Button from '../common/Button';
import './SignupForm.css'; // Assuming you have a CSS file for styling

const SignupForm = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [error, setError] = useState('');
    const history = useHistory();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            await createUser({ email, password, name });
            history.push('/login'); // Redirect to login after successful signup
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="signup-form">
            <h2>Sign Up</h2>
            {error && <p className="error">{error}</p>}
            <form onSubmit={handleSubmit}>
                <FormInput
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                <FormInput
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <FormInput
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <Button type="submit">Sign Up</Button>
            </form>
        </div>
    );
};

export default SignupForm;