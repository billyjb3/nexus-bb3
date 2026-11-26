import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  setPersistence,
  browserSessionPersistence,
} from 'firebase/auth';
import { auth } from './firebaseConfig.js';

const authStateListeners = new Set();
onAuthStateChanged(auth, (response) => {
  const { uid, email } = response || {};
  authStateListeners.forEach((callback) => callback({
    userId: uid,
    email,
  }));
});

export function addAuthStateListener(callback) {
  authStateListeners.add(callback);
  return () => authStateListeners.delete(callback);
}

export function createAccount(email, password) {
  return createUserWithEmailAndPassword(auth, email, password)
    .then(() => ({ status: 'success' }))
    .catch((error) => error);
}

export function login(email, password) {
  return signInWithEmailAndPassword(auth, email, password)
    .then(() => ({ status: 'success' }))
    .catch((error) => error);
}

export function logout() {
  return signOut(auth)
    .then(() => ({ status: 'success' }))
    .catch((error) => error);
}

export function setSessionPersistence(persistence) {
  return setPersistence(auth, persistence)
    .then(() => ({ status: 'success' }))
    .catch((error) => error);
}

export const persistenceValues = {
  browserSession: browserSessionPersistence,
};
