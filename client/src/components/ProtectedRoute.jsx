import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Pages wrapped in this redirect to /login when nobody is logged in
export default function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}