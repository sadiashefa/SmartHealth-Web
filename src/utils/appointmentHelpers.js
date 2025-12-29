// Utility functions for appointments
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../config/firebase';
import { COLLECTIONS } from './constants';

// Sample appointment data for testing
export const createSampleAppointment = async (patientId) => {
  const sampleAppointments = [
    {
      patientId: patientId,
      doctorId: 1,
      appointmentDate: new Date('2025-05-30T10:00:00').toISOString(),
      status: 'confirmed',
      reason: 'Regular dental checkup',
      notes: 'Patient requested early morning appointment',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      patientId: patientId,
      doctorId: 3,
      appointmentDate: new Date('2025-06-15T14:30:00').toISOString(),
      status: 'pending',
      reason: 'Tooth pain consultation',
      notes: 'Patient reports severe pain in upper left molar',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      patientId: patientId,
      doctorId: 2,
      appointmentDate: new Date('2025-04-20T09:15:00').toISOString(),
      status: 'completed',
      reason: 'Oral surgery consultation',
      notes: 'Surgery completed successfully',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      patientId: patientId,
      doctorId: 5,
      appointmentDate: new Date('2025-07-10T11:00:00').toISOString(),
      status: 'confirmed',
      reason: 'Orthodontic treatment follow-up',
      notes: 'Adjustment of braces required',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ];

  try {
    const appointmentPromises = sampleAppointments.map(appointment =>
      addDoc(collection(db, COLLECTIONS.APPOINTMENTS), appointment)
    );
    
    await Promise.all(appointmentPromises);
    console.log('Sample appointments created successfully!');
    return true;
  } catch (error) {
    console.error('Error creating sample appointments:', error);
    return false;
  }
};

// Format appointment date for display
export const formatAppointmentDate = (dateString) => {
  if (!dateString) return 'N/A';
  
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = date.getTime() - now.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) {
    return 'Today';
  } else if (diffDays === 1) {
    return 'Tomorrow';
  } else if (diffDays === -1) {
    return 'Yesterday';
  } else if (diffDays > 1 && diffDays <= 7) {
    return `In ${diffDays} days`;
  } else if (diffDays < -1 && diffDays >= -7) {
    return `${Math.abs(diffDays)} days ago`;
  } else {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  }
};

// Get appointment status color
export const getAppointmentStatusColor = (status) => {
  switch (status?.toLowerCase()) {
    case 'confirmed':
      return '#4caf50'; // Green
    case 'pending':
      return '#ff9800'; // Orange
    case 'cancelled':
      return '#f44336'; // Red
    case 'completed':
      return '#2196f3'; // Blue
    default:
      return '#757575'; // Grey
  }
};

// Sort appointments by date
export const sortAppointmentsByDate = (appointments, ascending = false) => {
  return [...appointments].sort((a, b) => {
    const dateA = new Date(a.appointmentDate);
    const dateB = new Date(b.appointmentDate);
    return ascending ? dateA - dateB : dateB - dateA;
  });
};
