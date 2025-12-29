import React from 'react';
import { Container, Typography, Box, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const Dashboard = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Failed to log out', error);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ py: 4 }}>
        <Typography variant="h4" gutterBottom>
          Welcome, {currentUser?.displayName || 'User'}!
        </Typography>
        <Typography variant="body1" paragraph>
          This is your smartHealth dashboard. More features will be added soon.
        </Typography>
        
        <Box sx={{ mt: 4 }}>
          <Typography variant="h5" gutterBottom>
            Your Information
          </Typography>
          <Typography variant="body1">
            <strong>Email:</strong> {currentUser?.email}
          </Typography>
          {currentUser?.phone && (
            <Typography variant="body1">
              <strong>Phone:</strong> {currentUser.phone}
            </Typography>
          )}
          {currentUser?.bloodGroup && (
            <Typography variant="body1">
              <strong>Blood Group:</strong> {currentUser.bloodGroup}
            </Typography>
          )}
          {currentUser?.gender && (
            <Typography variant="body1">
              <strong>Gender:</strong> {currentUser.gender}
            </Typography>
          )}
        </Box>
        
        <Button 
          variant="contained" 
          color="primary"
          onClick={handleLogout}
          sx={{ mt: 4 }}
        >
          Logout
        </Button>
      </Box>
    </Container>
  );
};

export default Dashboard;
