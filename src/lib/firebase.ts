import { initializeApp, getApps } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, UserCredential } from 'firebase/auth';
import { getDatabase, ref, set, get } from "firebase/database";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  databaseURL: process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
export const auth = getAuth(app);
export const database = getDatabase(app);
export const googleProvider = new GoogleAuthProvider();

async function initUserRecord(userCredential: UserCredential, username?: string) {
  const uid = userCredential.user.uid;
  const email = userCredential.user.email;
  const displayName = username || userCredential.user.displayName || email?.split('@')[0] || `user_${uid.substring(0, 5)}`;

  console.log(`Initializing record for user: ${uid} (${displayName})`);

  try {
    // Create user profile
    await set(ref(database, `users/${uid}`), {
      email,
      username: displayName,
      score: 0,
      solved: [],
      createdAt: Date.now()
    });
    
    // Add to leaderboard with 0 score
    await set(ref(database, `leaderboard/${uid}`), {
      username: displayName,
      score: 0,
      solved: [],
      lastUpdate: Date.now()
    });
    console.log("Database records created successfully.");
  } catch (error) {
    console.error("Error creating database records:", error);
  }
  
  return userCredential.user;
}

export async function registerUser(email: string, password: string, username: string) {
  console.log(`Attempting to register user: ${email}`);
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  return initUserRecord(userCredential, username);
}

export async function signInWithGoogle() {
  console.log("Attempting Google Sign-In");
  const userCredential = await signInWithPopup(auth, googleProvider);
  
  // Check if user is new, if so, initialize their record
  const userRef = ref(database, `users/${userCredential.user.uid}`);
  const snapshot = await get(userRef);
  
  if (!snapshot.exists()) {
    console.log("New Google user detected, initializing profile...");
    return initUserRecord(userCredential);
  }
  
  console.log("Existing user logged in via Google.");
  return userCredential.user;
}
