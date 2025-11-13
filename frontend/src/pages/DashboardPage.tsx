import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { isAuthenticated, getStoredUser } from '@/lib/api';
import { authService } from '@/services/auth';
import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';

export const DashboardPage = () => {
    const navigate = useNavigate();
    const user = getStoredUser();
    
    const logoutMutation = useMutation({
        mutationFn: () => authService.logout(),
        onSuccess: () => {
            navigate('/login', { replace: true });
        },
        onError: () => {
            // Even if logout fails, clear local auth data and redirect
            navigate('/login', { replace: true });
        }
    });

    const handleLogout = () => {
        logoutMutation.mutate();
    };

    if (!isAuthenticated()) {
        navigate('/login', { replace: true });
        return null;
    }

    return (
        <div className="min-h-screen bg-background p-4">
            <div className="max-w-4xl mx-auto space-y-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold">Dashboard</h1>
                    <Button 
                        onClick={handleLogout}
                        disabled={logoutMutation.isPending}
                        variant="outline"
                    >
                        {logoutMutation.isPending ? 'Signing Out...' : 'Sign Out'}
                    </Button>
                </div>
                
                <Card>
                    <CardHeader>
                        <CardTitle>Welcome back!</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {user && (
                            <div className="space-y-2">
                                <p><strong>Name:</strong> {user.name || 'N/A'}</p>
                                <p><strong>Email:</strong> {user.email}</p>
                                <p><strong>Role:</strong> {user.role}</p>
                                <p><strong>Email Verified:</strong> {user.isEmailVerified ? 'Yes' : 'No'}</p>
                            </div>
                        )}
                        <p className="text-muted-foreground">
                            You are successfully logged in to your dashboard.
                        </p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};