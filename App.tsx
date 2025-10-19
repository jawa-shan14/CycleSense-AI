import React, { useState } from 'react';
import LoginPage from './components/LoginPage';
import HomePage from './components/HomePage';
import AuthModal from './components/AuthModal';

// Simulated User type for authentication feature
export interface User {
  name: string;
  email: string;
  picture: string;
}

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const handleLogin = () => {
    // This function is now responsible for opening the modal, typically for Google sign-in simulation
    setIsAuthModalOpen(true);
  };
  
  const handleSignIn = (email: string) => {
    // In a real app, this would involve token exchange.
    // Here, we'll create a user profile from the email.
    const name = email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    setUser({
      name: name,
      email: email,
      picture: `https://api.dicebear.com/8.x/avataaars/svg?seed=${email}`,
    });
    setIsAuthModalOpen(false); // Close modal on successful sign-in
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <>
      {!user ? (
        <LoginPage onLogin={handleLogin} onSignIn={handleSignIn} />
      ) : (
        <HomePage user={user} onLogout={handleLogout} />
      )}
      <AuthModal 
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSignIn={handleSignIn}
      />
    </>
  );
};

export default App;
