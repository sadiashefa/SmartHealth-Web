import React from 'react';
import { useAuth } from '../hooks/useAuth';
import './Dashboard.css'; // Assuming you will create a CSS file for styling

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="dashboard">
      <h1>Welcome to the eHealth Dashboard</h1>
      {user ? (
        <div>
          <h2>Hello, {user.displayName || user.email}</h2>
          <p>Your account is successfully set up!</p>
        </div>
      ) : (
        <p>Please log in to access your dashboard.</p>
      )}
    </div>
  );
};

export default Dashboard;