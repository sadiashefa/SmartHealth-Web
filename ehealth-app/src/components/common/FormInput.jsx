import React from 'react';

const FormInput = ({ label, type, value, onChange, placeholder, error }) => {
    return (
        <div className="form-input">
            <label>{label}</label>
            <input
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className={`input ${error ? 'input-error' : ''}`}
            />
            {error && <span className="error-message">{error}</span>}
        </div>
    );
};

export default FormInput;