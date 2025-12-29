// Application constants

// Firebase collections
export const COLLECTIONS = {
  USERS: 'users',
  APPOINTMENTS: 'appointments',
  MEDICAL_RECORDS: 'medical_records',
};

// User roles
export const USER_ROLES = {
  PATIENT: 'patient',
  DOCTOR: 'doctor',
  ADMIN: 'admin',
};

// Blood groups
export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

// Gender options
export const GENDERS = ['Male', 'Female', 'Other'];

// Routes
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  DASHBOARD: '/',
  PROFILE: '/profile',
  APPOINTMENTS: '/appointments',
  MEDICAL_RECORDS: '/medical-records',
};

// Firebase error messages mapping to user-friendly messages
export const FIREBASE_ERROR_MESSAGES = {
  'auth/email-already-in-use': 'This email is already registered. Please use a different email or login.',
  'auth/invalid-email': 'Please enter a valid email address.',
  'auth/user-disabled': 'This account has been disabled. Please contact support.',
  'auth/user-not-found': 'No account found with this email. Please check your email or sign up.',
  'auth/wrong-password': 'Incorrect password. Please try again or reset your password.',
  'auth/too-many-requests': 'Too many unsuccessful login attempts. Please try again later.',
  'auth/network-request-failed': 'Network error. Please check your internet connection.'
};
