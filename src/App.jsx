import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext, AuthProvider } from './context/AuthContext';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import ProductManagement from './pages/ProductManagement';
import WarehouseManagement from './pages/WarehouseManagement';
import AdminRequests from './pages/AdminRequests';
import ProductionModule from './pages/ProductionModule';
import Invoices from './pages/Invoices';
import UserDashboard from './pages/UserDashboard';
import NewRequest from './pages/NewRequest';
import UserManagement from './pages/UserManagement';
import SuperAdminDashboard from './pages/SuperAdminDashboard';
import OrderHistory from './pages/OrderHistory';
import PaymentPage from './pages/PaymentPage';
import Unauthorized from './pages/Unauthorized';

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
    const { user } = useContext(AuthContext);
    if (!user) return <Navigate to="/login" />;
    
    // If specific roles are required, check them
    if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
        return <Navigate to="/unauthorized" />;
    }
    
    return children;
};

function App() {
    return (
        <AuthProvider>
            <Router>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/unauthorized" element={<Unauthorized />} />
                    
                    {/* Super Admin ONLY Route */}
                    <Route path="/super-admin-dashboard" element={
                        <ProtectedRoute allowedRoles={['SUPER_ADMIN']}>
                            <SuperAdminDashboard />
                        </ProtectedRoute>
                    } />

                    {/* Admin/Manager Routes */}
                    <Route path="/admin-dashboard" element={
                        <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']}>
                            <AdminDashboard />
                        </ProtectedRoute>
                    } />
                    <Route path="/products" element={
                        <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']}>
                            <ProductManagement />
                        </ProtectedRoute>
                    } />
                    <Route path="/warehouse" element={
                        <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']}>
                            <WarehouseManagement />
                        </ProtectedRoute>
                    } />
                    <Route path="/admin-requests" element={
                        <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']}>
                            <AdminRequests />
                        </ProtectedRoute>
                    } />
                    <Route path="/production" element={
                        <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']}>
                            <ProductionModule />
                        </ProtectedRoute>
                    } />
                    <Route path="/users" element={
                        <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']}>
                            <UserManagement />
                        </ProtectedRoute>
                    } />

                    {/* Staff Routes */}
                    <Route path="/user-dashboard" element={
                        <ProtectedRoute allowedRoles={['USER']}>
                            <UserDashboard />
                        </ProtectedRoute>
                    } />
                    <Route path="/new-request" element={
                        <ProtectedRoute allowedRoles={['USER']}>
                            <NewRequest />
                        </ProtectedRoute>
                    } />

                    {/* Shared Routes */}
                    <Route path="/orders" element={
                        <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'USER']}>
                            <OrderHistory />
                        </ProtectedRoute>
                    } />
                    <Route path="/payment/:orderId" element={
                        <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'USER']}>
                            <PaymentPage />
                        </ProtectedRoute>
                    } />
                    <Route path="/invoices" element={
                        <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'USER']}>
                            <Invoices />
                        </ProtectedRoute>
                    } />

                    {/* Default Redirects */}
                    <Route path="/" element={<Navigate to="/login" />} />
                </Routes>
            </Router>
        </AuthProvider>
    );
}

export default App;
