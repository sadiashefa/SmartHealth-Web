import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  query, 
  where, 
  updateDoc, 
  deleteDoc 
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { COLLECTIONS } from '../utils/constants';

// Get a user by ID
export const getUserById = async (userId) => {
  try {
    const userDoc = await getDoc(doc(db, COLLECTIONS.USERS, userId));
    if (userDoc.exists()) {
      return { id: userDoc.id, ...userDoc.data() };
    } else {
      return null;
    }
  } catch (error) {
    console.error('Error getting user by ID:', error);
    throw error;
  }
};

// Get users by role (e.g., all doctors)
export const getUsersByRole = async (role) => {
  try {
    const usersQuery = query(
      collection(db, COLLECTIONS.USERS),
      where('role', '==', role)
    );
    
    const querySnapshot = await getDocs(usersQuery);
    const users = [];
    
    querySnapshot.forEach((doc) => {
      users.push({ id: doc.id, ...doc.data() });
    });
    
    return users;
  } catch (error) {
    console.error('Error getting users by role:', error);
    throw error;
  }
};

// Update user data
export const updateUser = async (userId, userData) => {
  try {
    const userRef = doc(db, COLLECTIONS.USERS, userId);
    
    // Add update timestamp
    const updatedData = {
      ...userData,
      updatedAt: new Date().toISOString()
    };
    
    await updateDoc(userRef, updatedData);
    return true;
  } catch (error) {
    console.error('Error updating user:', error);
    throw error;
  }
};

// Delete user account (Note: This only deletes the Firestore document, not the Auth user)
export const deleteUserData = async (userId) => {
  try {
    await deleteDoc(doc(db, COLLECTIONS.USERS, userId));
    return true;
  } catch (error) {
    console.error('Error deleting user data:', error);
    throw error;
  }
};

// Search users by name
export const searchUsersByName = async (searchTerm) => {
  try {
    // Since Firestore doesn't support direct text search, we'll fetch all users
    // and filter them on the client side
    const querySnapshot = await getDocs(collection(db, COLLECTIONS.USERS));
    const users = [];
    
    querySnapshot.forEach((doc) => {
      const userData = doc.data();
      const fullName = `${userData.firstName} ${userData.lastName}`.toLowerCase();
      
      if (fullName.includes(searchTerm.toLowerCase())) {
        users.push({ id: doc.id, ...userData });
      }
    });
    
    return users;
  } catch (error) {
    console.error('Error searching users:', error);
    throw error;
  }
};
