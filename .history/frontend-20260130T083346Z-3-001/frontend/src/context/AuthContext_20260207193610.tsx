'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import api from '../utils/api';

interface User {
    id: number;
    email: string;
    full_name: string;
    role: 'client' | 'lawyer';
    linked_lawyer_id?: number;
}

interface AuthContextType {
    user: User | null;
    login: (token: string) => void;
    logout: () => void;
    loading: boolean;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    login: () => {},
    logout: () => {},
    loading: true,
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const initAuth = async () => {
            const token = localStorage.getItem('token');
            if (token) {
                try {
                    const res = await api.get('/users/me');
                    setUser(res.data);
                } catch (error) {
                    console.error('Auth check failed', error);
                    localStorage.removeItem('token');
                }
            }
            setLoading(false);
        };
        initAuth();
    }, []);

    const login = async (token: string) => {
        localStorage.setItem('token', token);
        try {
            const res = await api.get('/users/me');
            setUser(res.data);
            router.push('/dashboard');
        } catch (error) {
            console.error('Login user fetch failed', error);
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
        router.push('/login');
    };

    /* 🔥 BEAUTIFUL LOADING UI */
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600">
                <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-10 shadow-2xl flex flex-col items-center">
                    <div className="h-12 w-12 border-4 border-white/30 border-t-white rounded-full animate-spin mb-4" />
                    <h2 className="text-white text-xl font-semibold tracking-wide">
                        NYAYA
                    </h2>
                    <p className="text-white/80 mt-1 text-sm">
                        Securing your session…
                    </p>
                </div>
            </div>
        );
    }

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
