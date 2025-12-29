import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  CircularProgress,
  Alert,
  Paper,
  Grid,
  Fab,
  Tab,
  Tabs,
  Button
} from '@mui/material';
import { Add as AddIcon, CalendarMonth, History, Upcoming, DataObject } from '@mui/icons-material';
import { useAuth } from '../hooks/useAuth';
import { getPatientAppointments, getAllAppointments } from '../services/appointment.service';
import { createSampleAppointment } from '../utils/appointmentHelpers';
import AppointmentItem from '../components/appointments/AppointmentItem';

const MyAppointments = () => {
  const { currentUser } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tabValue, setTabValue] = useState(0);
  const [creatingData, setCreatingData] = useState(false);

  useEffect(() => {
    const fetchAppointments = async () => {
      console.log('🚀 MyAppointments useEffect triggered');
      console.log('👤 Current user:', currentUser);
      console.log('🔑 Current user UID:', currentUser?.uid);
      console.log('📧 Current user email:', currentUser?.email);
      
      if (!currentUser?.uid) {
        console.log('❌ No user UID available');
        setLoading(false);
        return;
      }
      
      try {
        setLoading(true);
        setError(null);
        console.log('📞 Calling getPatientAppointments with UID:', currentUser.uid);
        const userAppointments = await getPatientAppointments(currentUser.uid);
        console.log('✅ Received appointments:', userAppointments);
        setAppointments(userAppointments);
      } catch (err) {
        console.error('❌ Error fetching appointments:', err);
        setError('Failed to load appointments. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, [currentUser]);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleCreateSampleData = async () => {
    if (!currentUser?.uid) return;
    
    try {
      setCreatingData(true);
      await createSampleAppointment(currentUser.uid);
      // Refresh appointments after creating sample data
      const userAppointments = await getPatientAppointments(currentUser.uid);
      setAppointments(userAppointments);
      setError(null);
    } catch (err) {
      console.error('Error creating sample data:', err);
      setError('Failed to create sample appointments. Please try again.');
    } finally {
      setCreatingData(false);
    }
  };

  // Debug function to check all appointments
  const handleDebugAllAppointments = async () => {
    try {
      console.log('🔍 Fetching ALL appointments for debugging...');
      const allAppointments = await getAllAppointments();
      console.log('🔍 All appointments in database:', allAppointments);
      console.log('🔍 Current user UID for comparison:', currentUser?.uid);
      
      // Check if any appointments match the current user
      const matchingAppointments = allAppointments.filter(apt => apt.patientId === currentUser?.uid);
      console.log('🔍 Matching appointments for current user:', matchingAppointments);
    } catch (err) {
      console.error('❌ Error fetching all appointments:', err);
    }
  };

  // Filter appointments based on tab selection
  const filterAppointments = () => {
    const now = new Date();
    
    switch (tabValue) {
      case 0: // All appointments
        return appointments;
      case 1: // Upcoming appointments
        return appointments.filter(apt => {
          const aptDate = new Date(apt.dateTime);
          return aptDate >= now && apt.status !== 'cancelled' && apt.status !== 'completed';
        });
      case 2: // Past appointments
        return appointments.filter(apt => {
          const aptDate = new Date(apt.dateTime);
          return aptDate < now || apt.status === 'completed';
        });
      default:
        return appointments;
    }
  };

  const filteredAppointments = filterAppointments();

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
          <CircularProgress size={60} />
        </Box>
      </Container>
    );
  }

  // Show message if user is not authenticated
  if (!currentUser) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px" flexDirection="column">
          <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
            Please log in to view your appointments
          </Typography>
          <Button variant="contained" href="/login">
            Go to Login
          </Button>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', mb: 1 }}>
          My Appointments
        </Typography>
        <Typography variant="body1" color="text.secondary">
          View and manage your medical appointments
        </Typography>
      </Box>

      {/* Error Alert */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Statistics Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={4}>
          <Paper 
            elevation={3} 
            sx={{ 
              p: 3, 
              textAlign: 'center',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              borderRadius: 3,
              position: 'relative',
              overflow: 'hidden',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'rgba(255,255,255,0.1)',
                borderRadius: '50%',
                transform: 'scale(2) translate(-50%, -50%)',
                transformOrigin: 'top left',
              }
            }}
          >
            <CalendarMonth sx={{ fontSize: 40, mb: 1, position: 'relative', zIndex: 1 }} />
            <Typography variant="h4" sx={{ fontWeight: 'bold', position: 'relative', zIndex: 1 }}>
              {appointments.length}
            </Typography>
            <Typography variant="body2" sx={{ position: 'relative', zIndex: 1 }}>
              Total Appointments
            </Typography>
          </Paper>
        </Grid>
        
        <Grid item xs={12} sm={4}>
          <Paper 
            elevation={3} 
            sx={{ 
              p: 3, 
              textAlign: 'center',
              background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
              color: 'white',
              borderRadius: 3,
              position: 'relative',
              overflow: 'hidden',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'rgba(255,255,255,0.1)',
                borderRadius: '50%',
                transform: 'scale(2) translate(-50%, -50%)',
                transformOrigin: 'top left',
              }
            }}
          >
            <Upcoming sx={{ fontSize: 40, mb: 1, position: 'relative', zIndex: 1 }} />
            <Typography variant="h4" sx={{ fontWeight: 'bold', position: 'relative', zIndex: 1 }}>
              {appointments.filter(apt => {
                const aptDate = new Date(apt.dateTime);
                const now = new Date();
                return aptDate >= now && apt.status !== 'cancelled' && apt.status !== 'completed';
              }).length}
            </Typography>
            <Typography variant="body2" sx={{ position: 'relative', zIndex: 1 }}>
              Upcoming
            </Typography>
          </Paper>
        </Grid>
        
        <Grid item xs={12} sm={4}>
          <Paper 
            elevation={3} 
            sx={{ 
              p: 3, 
              textAlign: 'center',
              background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
              color: 'white',
              borderRadius: 3,
              position: 'relative',
              overflow: 'hidden',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'rgba(255,255,255,0.1)',
                borderRadius: '50%',
                transform: 'scale(2) translate(-50%, -50%)',
                transformOrigin: 'top left',
              }
            }}
          >
            <History sx={{ fontSize: 40, mb: 1, position: 'relative', zIndex: 1 }} />
            <Typography variant="h4" sx={{ fontWeight: 'bold', position: 'relative', zIndex: 1 }}>
              {appointments.filter(apt => apt.status === 'completed').length}
            </Typography>
            <Typography variant="body2" sx={{ position: 'relative', zIndex: 1 }}>
              Completed
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs 
          value={tabValue} 
          onChange={handleTabChange} 
          aria-label="appointment tabs"
          variant="fullWidth"
        >
          <Tab 
            label={`All (${appointments.length})`} 
            icon={<CalendarMonth />} 
            iconPosition="start"
          />
          <Tab 
            label={`Upcoming (${appointments.filter(apt => {
              const aptDate = new Date(apt.dateTime);
              const now = new Date();
              return aptDate >= now && apt.status !== 'cancelled' && apt.status !== 'completed';
            }).length})`} 
            icon={<Upcoming />} 
            iconPosition="start"
          />
          <Tab 
            label={`Past (${appointments.filter(apt => {
              const aptDate = new Date(apt.dateTime);
              const now = new Date();
              return aptDate < now || apt.status === 'completed';
            }).length})`} 
            icon={<History />} 
            iconPosition="start"
          />
        </Tabs>
      </Box>

      {/* Appointments List */}
      {filteredAppointments.length === 0 ? (
        <Paper 
          elevation={1} 
          sx={{ 
            p: 6, 
            textAlign: 'center',
            backgroundColor: 'grey.50'
          }}
        >
          <CalendarMonth sx={{ fontSize: 80, color: 'grey.400', mb: 2 }} />
          <Typography variant="h6" color="text.secondary" sx={{ mb: 1 }}>
            No appointments found
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            {tabValue === 0 && "You don't have any appointments yet."}
            {tabValue === 1 && "You don't have any upcoming appointments."}
            {tabValue === 2 && "You don't have any past appointments."}
          </Typography>
          
          {/* Sample Data Button - Only show when no appointments exist */}
          {appointments.length === 0 && (
            <Box sx={{ display: 'flex', gap: 2, flexDirection: 'column', alignItems: 'center' }}>
              <Button
                variant="outlined"
                color="primary"
                onClick={handleCreateSampleData}
                disabled={creatingData}
                startIcon={creatingData ? <CircularProgress size={20} /> : <DataObject />}
              >
                {creatingData ? 'Creating Sample Data...' : 'Create Sample Appointments'}
              </Button>
              
              <Button
                variant="outlined"
                color="secondary"
                onClick={handleDebugAllAppointments}
                sx={{ mt: 1 }}
              >
                Debug: Check All Appointments
              </Button>
            </Box>
          )}
        </Paper>
      ) : (
        <Box>
          {filteredAppointments.map((appointment) => (
            <AppointmentItem 
              key={appointment.id} 
              appointment={appointment} 
            />
          ))}
        </Box>
      )}

      {/* Floating Action Button */}
      <Fab
        color="primary"
        aria-label="add appointment"
        sx={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
          '&:hover': {
            background: 'linear-gradient(45deg, #1976D2 30%, #1E88E5 90%)',
          }
        }}
        onClick={() => {
          // TODO: Navigate to appointment booking page
          console.log('Navigate to book appointment');
        }}
      >
        <AddIcon />
      </Fab>
    </Container>
  );
};

export default MyAppointments;