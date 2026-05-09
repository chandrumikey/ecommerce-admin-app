import { Navigate, Outlet } from 'react-router-dom';
import { auth } from '../lib/auth';

export default function PrivateRoute() {
  return auth.isAuthenticated() ? <Outlet /> : <Navigate to="/login" replace />;
}