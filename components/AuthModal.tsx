import React, { useState } from 'react';
import { auth } from './src/config/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';

const GoogleLogo = () => (
    <svg className="h-6 w-6" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M44.5 24.3H42.8V24.3C42.8 23.3 42.7 22.3 42.5 21.3H24.5V28.3H35.5C35.1 30.7 33.7 32.7 31.6 34.1V39.2H38.2C42.2 35.3 44.5 30.2 44.5 24.3Z" fill="#4285F4"/>
        <path d="M24.5 45C30.9 45 36.3 42.7 40.2 39.2L33.6 34.1C31.5 35.5 28.3 36.5 24.5 36.5C18.3 36.5 13.2 32.4 11.2 26.8H4.3V31.9C7.3 38.2 15.2 45 24.5 45Z" fill="#34A853"/>
        <path d="M11.2 26.8C10.7 25.3 10.4 23.7 10.4 22C10.4 20.3 10.7 18.7 11.2 17.2V12.1H4.3C2.7 15.2 1.5 18.5 1.5 22C1.5 25.5 2.7 28.8 4.3 31.9L11.2 26.8Z" fill="#FBBC05"/>
        <path d="M24.5 10.5C27.9 10.5 31.1 11.7 33.5 14L40.4 7.1C36.3 3.3 30.9 1 24.5 1C15.2 1 7.3 7.8 4.3 14.1L11.2 19.2C13.2 13.6 18.3 10.5 24.5 10.5Z" fill="#EA4335"/>
    </svg>
);

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isRegister, setIsRegister] = useState(false);
    const [error, setError] = useState<string | null>(null);

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        try {
            if (isRegister) {
                await createUserWithEmailAndPassword(auth, email, password);
            } else {
                await signInWithEmailAndPassword(auth, email, password);
            }
            // onAuthStateChanged in App.tsx will update UI
            onClose();
        } catch (err: any) {
            setError(err?.message || 'Authentication failed.');
        }
    }

    return (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-60 flex items-center justify-center animate-fade-in" aria-modal="true" role="dialog">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm m-4 p-8 text-center relative">
                 <button onClick={onClose} className="absolute top-3 right-3 p-2 text-gray-400 hover:text-gray-600 rounded-full transition-colors" aria-label="Close">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                 </button>
                 <div className="flex justify-center mb-4">
                     <GoogleLogo />
                 </div>
                 <h2 className="text-2xl font-semibold text-brand-text-main">Sign in</h2>
                 <p className="text-sm text-brand-text-secondary mt-2 mb-8">to continue to CycleSense AI</p>

                 <form onSubmit={handleSubmit} className="space-y-4 text-left">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-brand-text-secondary mb-1">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            required
                            className="w-full px-3 py-2 text-brand-text-main bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-transparent"
                        />
                    </div>
                     <div>
                        <label htmlFor="password" className="block text-sm font-medium text-brand-text-secondary mb-1">Password</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                            className="w-full px-3 py-2 text-brand-text-main bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-transparent"
                        />
                         <div className="text-right mt-2">
                            <a href="#" onClick={(e) => e.preventDefault()} className="text-sm font-medium text-brand-primary hover:underline">
                                Forgot Password?
                            </a>
                        </div>
                    </div>
                    {error && <div className="text-sm text-red-600">{error}</div>}
                    <div className="pt-2">
                         <button type="submit" className="w-full px-6 py-3 text-sm font-bold text-white bg-gradient-to-r from-brand-primary to-fuchsia-500 rounded-lg hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary">
                             {isRegister ? 'Create account' : 'Sign In'}
                         </button>
                    </div>
                    <div className="text-center text-sm mt-2">
                        <button type="button" onClick={() => setIsRegister(!isRegister)} className="text-brand-primary underline">
                            {isRegister ? 'Have an account? Sign in' : "Don't have an account? Create one"}
                        </button>
                    </div>
                 </form>
                 <p className="text-xs text-gray-400 mt-8">
                    This is a simulated login. No data will be sent or stored.
                </p>
            </div>
        </div>
    );
};

export default AuthModal;