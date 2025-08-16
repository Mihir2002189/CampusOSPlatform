import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signInWithPopup, 
  signOut,
  updateProfile,
  User
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { auth, db, googleProvider, githubProvider } from "./firebase";

export interface UserRole {
  uid: string;
  email: string;
  displayName: string;
  role: 'student' | 'company';
  createdAt: Date;
  profileData?: {
    university?: string;
    major?: string;
    graduationYear?: number;
    companyName?: string;
    industry?: string;
    companySize?: string;
  };
}

// Email/Password Authentication
export const signUpWithEmail = async (
  email: string, 
  password: string, 
  displayName: string, 
  role: 'student' | 'company',
  profileData?: any
): Promise<UserRole> => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;
  
  // Update the user profile
  await updateProfile(user, { displayName });
  
  // Create user document in Firestore
  const userData: UserRole = {
    uid: user.uid,
    email: user.email!,
    displayName,
    role,
    createdAt: new Date(),
    profileData
  };
  
  await setDoc(doc(db, 'users', user.uid), userData);
  return userData;
};

export const signInWithEmail = async (email: string, password: string): Promise<UserRole> => {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;
  
  // Get user data from Firestore
  const userDoc = await getDoc(doc(db, 'users', user.uid));
  if (userDoc.exists()) {
    return userDoc.data() as UserRole;
  }
  
  throw new Error('User data not found');
};

// OAuth Authentication
export const signInWithGoogle = async (role: 'student' | 'company'): Promise<UserRole> => {
  const result = await signInWithPopup(auth, googleProvider);
  const user = result.user;
  
  // Check if user already exists
  const userDoc = await getDoc(doc(db, 'users', user.uid));
  
  if (!userDoc.exists()) {
    // Create new user document
    const userData: UserRole = {
      uid: user.uid,
      email: user.email!,
      displayName: user.displayName!,
      role,
      createdAt: new Date()
    };
    
    await setDoc(doc(db, 'users', user.uid), userData);
    return userData;
  }
  
  return userDoc.data() as UserRole;
};

export const signInWithGitHub = async (role: 'student' | 'company'): Promise<UserRole> => {
  const result = await signInWithPopup(auth, githubProvider);
  const user = result.user;
  
  // Check if user already exists
  const userDoc = await getDoc(doc(db, 'users', user.uid));
  
  if (!userDoc.exists()) {
    // Create new user document
    const userData: UserRole = {
      uid: user.uid,
      email: user.email!,
      displayName: user.displayName!,
      role,
      createdAt: new Date()
    };
    
    await setDoc(doc(db, 'users', user.uid), userData);
    return userData;
  }
  
  return userDoc.data() as UserRole;
};

// Sign out
export const signOutUser = async (): Promise<void> => {
  await signOut(auth);
};

// Get current user role data
export const getCurrentUserData = async (user: User): Promise<UserRole | null> => {
  if (!user) return null;
  
  const userDoc = await getDoc(doc(db, 'users', user.uid));
  return userDoc.exists() ? userDoc.data() as UserRole : null;
};