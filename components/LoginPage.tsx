import React, { useState } from 'react';

// Custom SVG icon to match the design.
const CycleSenseIcon = () => (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM14.5 16.5C14.5 16.5 12.5 18 10 18C7.5 18 6 15.5 6 15.5C6 15.5 7.5 14 10 14C12.5 14 14.5 16.5 14.5 16.5ZM10.83 11.67C10.27 12.03 9.61 12.25 8.91 12.25C7.29 12.25 6 10.96 6 9.33C6 7.71 7.29 6.42 8.91 6.42C10.53 6.42 11.83 7.71 11.83 9.33C11.83 10.19 11.45 10.97 10.83 11.5V11.67Z" fill="#a855f7" fillOpacity="0.6"/>
        <path d="M17.89 9.33C17.89 10.95 16.6 12.24 15.08 12.24C13.46 12.24 12.17 10.95 12.17 9.33C12.17 7.71 13.46 6.42 15.08 6.42C16.7 6.42 17.89 7.71 17.89 9.33Z" fill="#a855f7"/>
    </svg>
);

const GoogleLogo = () => (
    <svg className="h-5 w-5 mr-3" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M44.5 24.3H42.8V24.3C42.8 23.3 42.7 22.3 42.5 21.3H24.5V28.3H35.5C35.1 30.7 33.7 32.7 31.6 34.1V39.2H38.2C42.2 35.3 44.5 30.2 44.5 24.3Z" fill="#4285F4"/>
        <path d="M24.5 45C30.9 45 36.3 42.7 40.2 39.2L33.6 34.1C31.5 35.5 28.3 36.5 24.5 36.5C18.3 36.5 13.2 32.4 11.2 26.8H4.3V31.9C7.3 38.2 15.2 45 24.5 45Z" fill="#34A853"/>
        <path d="M11.2 26.8C10.7 25.3 10.4 23.7 10.4 22C10.4 20.3 10.7 18.7 11.2 17.2V12.1H4.3C2.7 15.2 1.5 18.5 1.5 22C1.5 25.5 2.7 28.8 4.3 31.9L11.2 26.8Z" fill="#FBBC05"/>
        <path d="M24.5 10.5C27.9 10.5 31.1 11.7 33.5 14L40.4 7.1C36.3 3.3 30.9 1 24.5 1C15.2 1 7.3 7.8 4.3 14.1L11.2 19.2C13.2 13.6 18.3 10.5 24.5 10.5Z" fill="#EA4335"/>
    </svg>
);

interface LoginPageProps {
    onLogin: () => void;
    onSignIn: (email: string) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onSignIn }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleEmailSignIn = (e: React.FormEvent) => {
        e.preventDefault();
        if (email && password) {
            onSignIn(email);
        } else {
            alert('Please enter both email and password.');
        }
    };

    return (
        <div 
            className="min-h-screen w-full bg-contain bg-center bg-no-repeat font-sans flex items-center justify-center p-4"
            style={{ 
                backgroundImage: "url('https://static.vecteezy.com/system/resources/previews/002/867/974/original/menstruation-period-calendar-women-to-check-date-cycle-illustration-vector.jpg')",
                backgroundColor: '#fdf2f8' // A light pinkish color from the image palette
            }}
            role="main"
        >
            <div className="w-full max-w-md bg-white/90 backdrop-blur-sm p-8 sm:p-10 rounded-2xl shadow-2xl border border-gray-200/50">
                <div className="flex justify-center mb-4" aria-hidden="true">
                    <CycleSenseIcon />
                </div>
                <h1 className="text-center text-3xl font-extrabold text-brand-text-main">
                    Cycle<span className="text-brand-primary">Sense</span>
                </h1>
                <p className="text-center text-brand-text-secondary mt-2 mb-8">
                    Welcome back!
                </p>

                <form onSubmit={handleEmailSignIn} className="space-y-4">
                    <div>
                        <label htmlFor="email" className="sr-only">Email</label>
                        <input
                            id="email"
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            aria-required="true"
                            className="w-full px-4 py-3 text-brand-text-main bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-transparent transition"
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className="sr-only">Password</label>
                        <input
                            id="password"
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            aria-required="true"
                            className="w-full px-4 py-3 text-brand-text-main bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-transparent transition"
                        />
                    </div>
                    
                    <div className="pt-2 space-y-4">
                        
                        <button
                            type="submit"
                            className="w-full px-6 py-3 text-sm font-bold text-white bg-brand-text-main rounded-lg hover:bg-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900"
                        >
                            Log in
                        </button>

                        <div className="relative flex items-center">
                            <div className="flex-grow border-t border-gray-300"></div>
                            <span className="flex-shrink mx-4 text-gray-500 text-sm">or</span>
                            <div className="flex-grow border-t border-gray-300"></div>
                        </div>

                        <button
                            type="button"
                            onClick={onLogin}
                            className="w-full flex items-center justify-center px-6 py-3 text-sm font-semibold text-brand-text-main bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary"
                        >
                            <GoogleLogo />
                            Continue with Google
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;