import { 
  collection, 
  query, 
  where, 
  getDocs, 
  orderBy,
  addDoc 
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { COLLECTIONS } from '../utils/constants';

// Get appointments for a specific patient
export const getPatientAppointments = async (patientId) => {
  try {
    console.log('🔍 Fetching appointments for patientId:', patientId);
    console.log('🔍 Using collection:', COLLECTIONS.APPOINTMENTS);
    
    // First try without orderBy to avoid index issues
    const appointmentsQuery = query(
      collection(db, COLLECTIONS.APPOINTMENTS),
      where('patientDocID', '==', patientId)
    );
    
    console.log('🔍 Query created, executing...');
    const querySnapshot = await getDocs(appointmentsQuery);
    console.log('🔍 Query executed, snapshot size:', querySnapshot.size);
    
    const appointments = [];
    
    querySnapshot.forEach((doc) => {
      const appointmentData = { id: doc.id, ...doc.data() };
      console.log('🔍 Found appointment:', appointmentData);
      appointments.push(appointmentData);
    });
    
    // Sort appointments by date on the client side
    appointments.sort((a, b) => new Date(b.appointmentDate) - new Date(a.appointmentDate));
    
    console.log('🔍 Total appointments found:', appointments.length);
    return appointments;
  } catch (error) {
    console.error('❌ Error getting patient appointments:', error);
    console.error('❌ Error code:', error.code);
    console.error('❌ Error message:', error.message);
    console.error('❌ Full error:', error);
    throw error;
  }
};

// Get all appointments (for admin/doctor view)
export const getAllAppointments = async () => {
  try {
    const appointmentsQuery = query(
      collection(db, COLLECTIONS.APPOINTMENTS),
      orderBy('appointmentDate', 'desc')
    );
    
    const querySnapshot = await getDocs(appointmentsQuery);
    const appointments = [];
    
    querySnapshot.forEach((doc) => {
      appointments.push({ id: doc.id, ...doc.data() });
    });
    
    return appointments;
  } catch (error) {
    console.error('Error getting all appointments:', error);
    throw error;
  }
};

// Create a new appointment
export const createAppointment = async (appointmentData) => {
  try {
    console.log('📝 Creating new appointment:', appointmentData);
    
    const newAppointment = {
      ...appointmentData,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    const docRef = await addDoc(collection(db, COLLECTIONS.APPOINTMENTS), newAppointment);
    console.log('✅ Appointment created successfully with ID:', docRef.id);
    
    return { id: docRef.id, ...newAppointment };
  } catch (error) {
    console.error('❌ Error creating appointment:', error);
    throw error;
  }
};