import React from 'react';
import { 
  Card, 
  CardContent, 
  Typography, 
  Box, 
  Avatar, 
  Chip, 
  Grid
} from '@mui/material';
import {
  AccessTime,
  CalendarToday,
  Email,
  School
} from '@mui/icons-material';
import { getDoctorById } from '../../utils/doctorsData';

const AppointmentItem = ({ appointment }) => {
  const doctor = getDoctorById(appointment.doctorId);
  
  if (!doctor) {
    return null; // Don't render if doctor not found
  }

  // Format date and time
 const formatDateTime = (dateTime) => {
  if (!dateTime) return 'N/A';
  
  // Handle Firebase Timestamp objects
  const date = dateTime.toDate ? dateTime.toDate() : new Date(dateTime);
  
  return {
    date: date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    }),
    time: date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  };
};

  const { date, time } = formatDateTime(appointment.dateTime);

  // Status color mapping
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'confirmed':
        return 'success';
      case 'pending':
        return 'warning';
      case 'cancelled':
        return 'error';
      case 'completed':
        return 'info';
      default:
        return 'default';
    }
  };

  return (
    <Card 
      sx={{ 
        mb: 3, 
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)', 
        borderRadius: 3,
        border: '1px solid',
        borderColor: 'grey.200',
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.3s ease-in-out',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 8px 30px rgba(0,0,0,0.15)',
          borderColor: 'primary.light',
        }
      }}
    >
      {/* Status indicator stripe */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          backgroundColor: `${getStatusColor(appointment.status)}.main`,
          borderRadius: '3px 3px 0 0',
        }}
      />
      
      <CardContent sx={{ p: 3, position: 'relative' }}>
        <Grid container spacing={3}>
          {/* Doctor Info Section */}
          <Grid item xs={12} md={8}>
            <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
              <Avatar
                src={doctor.image}
                sx={{ 
                  width: 80, 
                  height: 80, 
                  mr: 2,
                  border: '3px solid white',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  fontSize: '1.5rem',
                  fontWeight: 'bold',
                  color: 'white'
                }}
              >
                {doctor.name.split(' ').map(n => n[0]).join('')}
              </Avatar>
              
              <Box sx={{ flex: 1 }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 0.5 }}>
                  {doctor.name}
                </Typography>
                
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  {doctor.sector}
                </Typography>
                
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
                  <Typography variant="body2" color="text.secondary">
                    Experience: {doctor.experience} years
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Patients: {doctor.patients}
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <Email sx={{ fontSize: 16, color: 'text.secondary' }} />
                    <Typography variant="body2" color="text.secondary">
                      {doctor.email}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Box>

            {/* Doctor Degrees */}
            <Box sx={{ mb: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <School sx={{ fontSize: 16, color: 'primary.main', mr: 0.5 }} />
                <Typography variant="subtitle2" color="primary.main">
                  Qualifications
                </Typography>
              </Box>
              <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.85rem' }}>
                {doctor.degrees}
              </Typography>
            </Box>
          </Grid>

          {/* Appointment Details Section */}
          <Grid item xs={12} md={4}>
            <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              {/* Status */}
              <Box sx={{ mb: 2, textAlign: { xs: 'left', md: 'right' } }}>
                <Chip
                  label={appointment.status || 'Pending'}
                  color={getStatusColor(appointment.status)}
                  size="small"
                  sx={{ 
                    fontWeight: 'bold',
                    fontSize: '0.75rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}
                />
              </Box>

              {/* Date and Time */}
              <Box sx={{ mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <CalendarToday sx={{ fontSize: 16, color: 'primary.main', mr: 1 }} />
                  <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                    {date}
                  </Typography>
                </Box>
                
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <AccessTime sx={{ fontSize: 16, color: 'primary.main', mr: 1 }} />
                  <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                    {time}
                  </Typography>
                </Box>
              </Box>

              {/* Additional Details */}
              {appointment.reason && (
                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 0.5 }}>
                    Reason for Visit
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {appointment.reason}
                  </Typography>
                </Box>
              )}

              {appointment.notes && (
                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 0.5 }}>
                    Notes
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {appointment.notes}
                  </Typography>
                </Box>
              )}

              {/* Appointment ID */}
              <Box sx={{ mt: 'auto' }}>
                <Typography variant="caption" color="text.secondary">
                  Appointment ID: {appointment.id}
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default AppointmentItem;