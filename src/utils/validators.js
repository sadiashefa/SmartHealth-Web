// Validation functions for eHealth application

// Email validation
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Password validation - minimum 6 characters, at least one number
export const isValidPassword = (password) => {
  return password.length >= 6 && /\d/.test(password);
};

// Phone number validation
export const isValidPhone = (phone) => {
  const phoneRegex = /^\+?[0-9]{10,15}$/;
  return phoneRegex.test(phone);
};

// Name validation - at least 2 characters, letters only
export const isValidName = (name) => {
  return name.length >= 2 && /^[A-Za-z\s]+$/.test(name);
};

// Date validation - must be a valid date and not in the future
export const isValidDate = (dateString) => {
  const date = new Date(dateString);
  const today = new Date();
  return date instanceof Date && !isNaN(date) && date <= today;
};

// Address validation - at least 5 characters
export const isValidAddress = (address) => {
  return address.length >= 5;
};

// Form validation for signup
export const validateSignupForm = (data) => {
  const errors = {};
  
  if (!data.firstName) errors.firstName = 'First name is required';
  else if (!isValidName(data.firstName)) errors.firstName = 'Please enter a valid first name';
  
  if (!data.lastName) errors.lastName = 'Last name is required';
  else if (!isValidName(data.lastName)) errors.lastName = 'Please enter a valid last name';
  
  if (!data.email) errors.email = 'Email is required';
  else if (!isValidEmail(data.email)) errors.email = 'Please enter a valid email address';
  
  if (!data.password) errors.password = 'Password is required';
  else if (!isValidPassword(data.password)) 
    errors.password = 'Password must be at least 6 characters and contain a number';
  
  if (data.password !== data.confirmPassword) 
    errors.confirmPassword = 'Passwords do not match';
  
  if (!data.phone) errors.phone = 'Phone number is required';
  else if (!isValidPhone(data.phone)) errors.phone = 'Please enter a valid phone number';
  
  if (!data.address) errors.address = 'Address is required';
  else if (!isValidAddress(data.address)) errors.address = 'Address is too short';
  
  if (!data.gender) errors.gender = 'Gender is required';
  
  if (!data.bloodGroup) errors.bloodGroup = 'Blood group is required';
  
  if (!data.dateOfBirth) errors.dateOfBirth = 'Date of birth is required';
  else if (!isValidDate(data.dateOfBirth)) errors.dateOfBirth = 'Please enter a valid date of birth';
  
  return errors;
};

// Form validation for login
export const validateLoginForm = (data) => {
  const errors = {};
  
  if (!data.email) errors.email = 'Email is required';
  else if (!isValidEmail(data.email)) errors.email = 'Please enter a valid email address';
  
  if (!data.password) errors.password = 'Password is required';
  
  return errors;
};
