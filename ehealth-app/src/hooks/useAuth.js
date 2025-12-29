import { useState, useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { auth } from '../config/firebase';

const useAuth = () => {
  const { setCurrentUser } = useContext(AuthContext);
  const [error, setError] = useState(null);

  const signup = async (email, password, additionalData) => {
    try {
      const userCredential = await auth.createUserWithEmailAndPassword(email, password);
      const user = userCredential.user;
      // Save additional user data to the "users" collection in Firestore
      // await userService.createUserProfile(user, additionalData);
      setCurrentUser(user);
    } catch (err) {
      setError(err.message);
    }
  };

  const login = async (email, password) => {
    try {
      const userCredential = await auth.signInWithEmailAndPassword(email, password);
      setCurrentUser(userCredential.user);
    } catch (err) {
      setError(err.message);
    }
  };

  const logout = async () => {
    try {
      await auth.signOut();
      setCurrentUser(null);
    } catch (err) {
      setError(err.message);
    }
  };

  return {
    signup,
    login,
    logout,
    error,
  };
};

export default useAuth;