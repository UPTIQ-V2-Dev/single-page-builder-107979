import { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { isAuthenticated } from '@/lib/api';

interface ProtectedRouteProps {
    children: ReactNode;
}

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
    const location = useLocation();
    
    if (!isAuthenticated()) {
        return (
            <Navigate 
                to={`/login?redirect=${encodeURIComponent(location.pathname)}`} 
                replace 
            />
        );
    }
    
    return <>{children}</>;
};