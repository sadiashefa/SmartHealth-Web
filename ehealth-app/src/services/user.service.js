import { db } from '../config/firebase';

const userService = {
  createUser: async (userData) => {
    try {
      const userRef = db.collection('users').doc(userData.email);
      await userRef.set(userData);
      return { success: true, message: 'User created successfully' };
    } catch (error) {
      return { success: false, message: error.message };
    }
  },

  getUser: async (email) => {
    try {
      const userRef = db.collection('users').doc(email);
      const doc = await userRef.get();
      if (doc.exists) {
        return { success: true, data: doc.data() };
      } else {
        return { success: false, message: 'User not found' };
      }
    } catch (error) {
      return { success: false, message: error.message };
    }
  },

  updateUser: async (email, updatedData) => {
    try {
      const userRef = db.collection('users').doc(email);
      await userRef.update(updatedData);
      return { success: true, message: 'User updated successfully' };
    } catch (error) {
      return { success: false, message: error.message };
    }
  },

  deleteUser: async (email) => {
    try {
      const userRef = db.collection('users').doc(email);
      await userRef.delete();
      return { success: true, message: 'User deleted successfully' };
    } catch (error) {
      return { success: false, message: error.message };
    }
  }
};

export default userService;