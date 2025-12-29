import React from 'react';
import './Button.css'; // Assuming you have a CSS file for button styles

const Button = ({ onClick, children, type = 'button', className = '', disabled = false }) => {
    return (
        <button
            onClick={onClick}
            type={type}
            className={`custom-button ${className}`}
            disabled={disabled}
        >
            {children}
        </button>
    );
};

export default Button;