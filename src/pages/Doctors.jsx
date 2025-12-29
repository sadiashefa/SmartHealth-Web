import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Avatar,
  Chip,
  Button,
  TextField,
  InputAdornment,
  Paper,
  IconButton,
  Collapse,
  Divider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  CircularProgress
} from '@mui/material';
import {
  Search as SearchIcon,
  AccessTime as TimeIcon,
  Star as StarIcon,
  People as PeopleIcon,
  School as SchoolIcon,
  CalendarToday as CalendarIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  AttachMoney as MoneyIcon,
  LocalHospital as HospitalIcon
} from '@mui/icons-material';
import { useAuth } from '../hooks/useAuth';
import { createAppointment } from '../services/appointment.service';
import { demoAvailableDoctors } from '../utils/doctorsData';

const Doctors = () => {
  const { currentUser } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');
  const [expandedDoctors, setExpandedDoctors] = useState({});
  const [bookingDialog, setBookingDialog] = useState({ open: false, doctor: null });
  const [bookingData, setBookingData] = useState({
    date: '',
    time: '',
    reason: ''
  });
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Get unique specialties for filter
  const specialties = [...new Set(demoAvailableDoctors.flatMap(doctor => doctor.specializations))];

  // Filter doctors based on search and specialty
  const filteredDoctors = demoAvailableDoctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.sector.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = !selectedSpecialty || doctor.specializations.includes(selectedSpecialty);
    return matchesSearch && matchesSpecialty;
  });

  const toggleExpanded = (doctorId) => {
    setExpandedDoctors(prev => ({
      ...prev,
      [doctorId]: !prev[doctorId]
    }));
  };

  const handleBookAppointment = (doctor) => {
    if (!currentUser) {
      alert('Please log in to book an appointment');
      return;
    }
    setBookingDialog({ open: true, doctor });
    setBookingData({ date: '', time: '', reason: '' });
    setBookingError('');
    setBookingSuccess(false);
  };

  const handleCloseBookingDialog = () => {
    setBookingDialog({ open: false, doctor: null });
    setBookingData({ date: '', time: '', reason: '' });
    setBookingError('');
    setBookingSuccess(false);
  };

  const handleBookingSubmit = async () => {
    if (!bookingData.date || !bookingData.time || !bookingData.reason) {
      setBookingError('Please fill in all required fields');
      return;
    }

    try {
      setBookingLoading(true);
      setBookingError('');

      const appointmentDateTime = new Date(`${bookingData.date}T${bookingData.time}`);
      
      const appointmentData = {
        patientId: currentUser.uid,
        doctorId: bookingDialog.doctor.id,
        appointmentDate: appointmentDateTime.toISOString(),
        reason: bookingData.reason,
        notes: `Appointment booked through online system for ${bookingData.reason}`
      };

      await createAppointment(appointmentData);
      setBookingSuccess(true);
      
      setTimeout(() => {
        handleCloseBookingDialog();
      }, 2000);

    } catch (error) {
      console.error('Error booking appointment:', error);
      setBookingError('Failed to book appointment. Please try again.');
    } finally {
      setBookingLoading(false);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4, textAlign: 'center' }}>
        <Typography variant="h3" component="h1" sx={{ 
          fontWeight: 'bold', 
          mb: 2,
          background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}>
          Our Medical Specialists
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
          Find and book appointments with our experienced doctors
        </Typography>

        {/* Search and Filter */}
        <Paper elevation={3} sx={{ p: 3, mb: 4, borderRadius: 3 }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                variant="outlined"
                placeholder="Search doctors by name or specialty..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon color="primary" />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                  }
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <FormControl fullWidth>
                <InputLabel>Filter by Specialty</InputLabel>
                <Select
                  value={selectedSpecialty}
                  label="Filter by Specialty"
                  onChange={(e) => setSelectedSpecialty(e.target.value)}
                  sx={{ borderRadius: 2 }}
                >
                  <MenuItem value="">All Specialties</MenuItem>
                  {specialties.map((specialty) => (
                    <MenuItem key={specialty} value={specialty}>
                      {specialty}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={2}>
              <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>
                {filteredDoctors.length} doctor{filteredDoctors.length !== 1 ? 's' : ''} found
              </Typography>
            </Grid>
          </Grid>
        </Paper>
      </Box>

      {/* Doctors Grid */}
      <Grid container spacing={4} alignItems="stretch">
        {filteredDoctors.map((doctor) => (
          <Grid item xs={12} md={6} lg={4} key={doctor.id} style={{ display: 'flex' }}>
            <Card 
              elevation={4}
              sx={{ 
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                height: '100%',
                minHeight: 400, // Ensures consistent height
                borderRadius: 3,
                overflow: 'hidden',
                transition: 'all 0.3s ease-in-out',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.12)',
                },
                position: 'relative'
              }}
            >
              {/* Doctor Image and Basic Info */}
              <Box sx={{ 
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                p: 3,
                textAlign: 'center',
                position: 'relative'
              }}>
                <Avatar
                  src={doctor.image}
                  alt={doctor.name}
                  sx={{ 
                    width: 100, 
                    height: 100, 
                    mx: 'auto', 
                    mb: 2,
                    border: '4px solid rgba(255,255,255,0.3)',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.3)'
                  }}
                />
                <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
                  {doctor.name}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9, mb: 2 }}>
                  {doctor.sector}
                </Typography>
                {/* Rating and Stats */}
                <Box sx={{ display: 'flex', justifyContent: 'center', gap: 3, mb: 2 }}>
                  <Box sx={{ textAlign: 'center' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 0.5 }}>
                      <StarIcon sx={{ fontSize: 16, mr: 0.5 }} />
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        {doctor.rating}
                      </Typography>
                    </Box>
                    <Typography variant="caption" sx={{ opacity: 0.8 }}>
                      Rating
                    </Typography>
                  </Box>
                  <Box sx={{ textAlign: 'center' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 0.5 }}>
                      <PeopleIcon sx={{ fontSize: 16, mr: 0.5 }} />
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        {doctor.patients}
                      </Typography>
                    </Box>
                    <Typography variant="caption" sx={{ opacity: 0.8 }}>
                      Patients
                    </Typography>
                  </Box>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="body2" sx={{ fontWeight: 'bold', mb: 0.5 }}>
                      {doctor.experience}+
                    </Typography>
                    <Typography variant="caption" sx={{ opacity: 0.8 }}>
                      Years Exp.
                    </Typography>
                  </Box>
                </Box>
              </Box>

              <CardContent sx={{ p: 3 }}>
                {/* Specializations */}
                <Box sx={{ mb: 3 }}>
                  <Typography variant="subtitle2" sx={{ mb: 1, color: 'primary.main', fontWeight: 'bold' }}>
                    Specializations
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {doctor.specializations.map((spec, index) => (
                      <Chip
                        key={index}
                        label={spec}
                        size="small"
                        sx={{
                          background: 'linear-gradient(45deg, #e3f2fd, #bbdefb)',
                          color: 'primary.main',
                          fontWeight: 'medium'
                        }}
                      />
                    ))}
                  </Box>
                </Box>

                {/* Quick Info */}
                <Grid container spacing={2} sx={{ mb: 3 }}>
                  <Grid item xs={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <MoneyIcon sx={{ fontSize: 18, mr: 1, color: 'success.main' }} />
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        BDT 500
                      </Typography>
                    </Box>
                    <Typography variant="caption" color="text.secondary">
                      Consultation Fee
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <TimeIcon sx={{ fontSize: 18, mr: 1, color: 'info.main' }} />
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        Available
                      </Typography>
                    </Box>
                    <Typography variant="caption" color="text.secondary">
                      {doctor.availability}
                    </Typography>
                  </Grid>
                </Grid>

                {/* Degrees Section */}
                <Box sx={{ mb: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Typography variant="subtitle2" sx={{ color: 'primary.main', fontWeight: 'bold' }}>
                      <SchoolIcon sx={{ fontSize: 16, mr: 0.5 }} />
                      Qualifications
                    </Typography>
                    <IconButton 
                      size="small" 
                      onClick={() => toggleExpanded(doctor.id)}
                      sx={{ color: 'primary.main' }}
                    >
                      {expandedDoctors[doctor.id] ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                    </IconButton>
                  </Box>
                  <Collapse in={expandedDoctors[doctor.id]}>
                    <Paper 
                      elevation={0} 
                      sx={{ 
                        p: 2, 
                        backgroundColor: 'grey.50', 
                        borderRadius: 2,
                        border: '1px solid',
                        borderColor: 'grey.200'
                      }}
                    >
                      <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
                        {doctor.degrees}
                      </Typography>
                    </Paper>
                  </Collapse>
                  {!expandedDoctors[doctor.id] && (
                    <Typography variant="body2" color="text.secondary" sx={{ 
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                    }}>
                      {doctor.degrees}
                    </Typography>
                  )}
                </Box>

                <Divider sx={{ mb: 3 }} />

                {/* Action Buttons */}
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button
                    variant="contained"
                    fullWidth
                    onClick={() => handleBookAppointment(doctor)}
                    startIcon={<CalendarIcon />}
                    sx={{
                      borderRadius: 2,
                      py: 1.5,
                      background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
                      '&:hover': {
                        background: 'linear-gradient(45deg, #1976D2 30%, #1E88E5 90%)',
                      }
                    }}
                  >
                    Book Appointment
                  </Button>
                  <Button
                    variant="outlined"
                    sx={{ 
                      borderRadius: 2,
                      minWidth: 'auto',
                      px: 2
                    }}
                  >
                    <HospitalIcon />
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* No Results */}
      {filteredDoctors.length === 0 && (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <HospitalIcon sx={{ fontSize: 80, color: 'grey.400', mb: 2 }} />
          <Typography variant="h6" color="text.secondary" sx={{ mb: 1 }}>
            No doctors found
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Try adjusting your search criteria or browse all doctors
          </Typography>
          <Button
            variant="outlined"
            onClick={() => {
              setSearchTerm('');
              setSelectedSpecialty('');
            }}
            sx={{ mt: 2 }}
          >
            Clear Filters
          </Button>
        </Box>
      )}
      
      {/* Booking Dialog */}
      <Dialog 
        open={bookingDialog.open} 
        onClose={handleCloseBookingDialog}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle sx={{ 
          background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
          color: 'white'
        }}>
          Book Appointment with {bookingDialog.doctor?.name}
        </DialogTitle>
        
        <DialogContent sx={{ mt: 2 }}>
          {bookingSuccess ? (
            <Alert severity="success" sx={{ mb: 2 }}>
              Appointment booked successfully! You will be redirected shortly.
            </Alert>
          ) : (
            <>
              {bookingError && (
                <Alert severity="error" sx={{ mb: 2 }}>
                  {bookingError}
                </Alert>
              )}
              
              <Box sx={{ mb: 3 }}>
                <Typography variant="body1" color="text.secondary">
                  Doctor: <strong>{bookingDialog.doctor?.name}</strong>
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Specialty: {bookingDialog.doctor?.sector}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Fee: {bookingDialog.doctor?.consultationFee}
                </Typography>
              </Box>

              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Appointment Date"
                    type="date"
                    value={bookingData.date}
                    onChange={(e) => setBookingData(prev => ({ ...prev, date: e.target.value }))}
                    InputLabelProps={{ shrink: true }}
                    inputProps={{
                      min: new Date().toISOString().split('T')[0] // Today or later
                    }}
                    required
                  />
                </Grid>
                
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Appointment Time"
                    type="time"
                    value={bookingData.time}
                    onChange={(e) => setBookingData(prev => ({ ...prev, time: e.target.value }))}
                    InputLabelProps={{ shrink: true }}
                    required
                  />
                </Grid>
                
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Reason for Visit"
                    multiline
                    rows={3}
                    value={bookingData.reason}
                    onChange={(e) => setBookingData(prev => ({ ...prev, reason: e.target.value }))}
                    placeholder="Please describe your symptoms or reason for the appointment..."
                    required
                  />
                </Grid>
              </Grid>
            </>
          )}
        </DialogContent>
        
        {!bookingSuccess && (
          <DialogActions sx={{ p: 3 }}>
            <Button onClick={handleCloseBookingDialog}>
              Cancel
            </Button>
            <Button 
              variant="contained" 
              onClick={handleBookingSubmit}
              disabled={bookingLoading}
              startIcon={bookingLoading ? <CircularProgress size={20} /> : null}
              sx={{
                background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
                '&:hover': {
                  background: 'linear-gradient(45deg, #1976D2 30%, #1E88E5 90%)',
                }
              }}
            >
              {bookingLoading ? 'Booking...' : 'Book Appointment'}
            </Button>
          </DialogActions>
        )}
      </Dialog>
    </Container>
  );
};

export default Doctors;
