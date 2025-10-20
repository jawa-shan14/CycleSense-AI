import React, { useEffect, useState } from 'react';
import LoginPage from './components/LoginPage';
import HomePage from './components/HomePage';
import AuthModal from './components/AuthModal';
import { auth } from './components/src/config/firebase';
import { onAuthStateChanged, signOut, User as FirebaseUser } from 'firebase/auth';

// App-level simplified User type used by UI components
export interface User {
  name: string;
  email: string;
  picture: string;
}

const firebaseToAppUser = (u: FirebaseUser | null): User | null => {
  if (!u) return null;
  const email = u.email || '';
  const name = email ? email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) : 'User';
  return {
    name,
    email,
    picture: `https://api.dicebear.com/8.x/avataaars/svg?seed=${email || u.uid}`,
  };
}

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseToAppUser(firebaseUser));
      // Close modal if user signs in
      if (firebaseUser) setIsAuthModalOpen(false);
    });
    return () => unsub();
  }, []);

  const handleLogin = () => setIsAuthModalOpen(true);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (e) {
      console.warn('Sign out failed', e);
    }
  };

  return (
    <>
      {!user ? (
        <LoginPage onLogin={handleLogin} />
      ) : (
        <HomePage user={user} onLogout={handleLogout} />
      )}
      <AuthModal 
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />
    </>
  );
};

export default App;
