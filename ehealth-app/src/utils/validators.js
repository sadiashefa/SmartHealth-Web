export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
};

export const validatePassword = (password) => {
  return password.length >= 6;
};

export const validateUsername = (username) => {
  return username.trim().length > 0;
};

export const validateForm = (formData) => {
  const { email, password, username } = formData;
  return (
    validateEmail(email) &&
    validatePassword(password) &&
    validateUsername(username)
  );
};