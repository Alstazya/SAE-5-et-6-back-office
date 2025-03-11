import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { LoginForm } from './components/LoginForm';
import { MuseumsPage } from './pages/MuseumsPage';
import { MuseumDetailPage } from './pages/MuseumDetailPage';
import MuralView from './pages/MuralView';
import { Navbar } from './components/NavBar';
import { useAuthStore } from './store/authStore';
import 'react-toastify/dist/ReactToastify.css';

const queryClient = new QueryClient();

const PrivateRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const isAuthenticated = useAuthStore(state => state.isAuthenticated());
  return isAuthenticated ? (
    <>
      <Navbar />
      {children}
    </>
  ) : <Navigate to="/login" />;
};

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="min-h-screen bg-gray-100">
          <Routes>
            <Route path="/login" element={
              <div className="min-h-screen flex items-center justify-center px-4">
                <LoginForm />
              </div>
            } />
            <Route path="/museums" element={
              <PrivateRoute>
                <MuseumsPage />
              </PrivateRoute>
            } />
            <Route path="/museums/:id" element={
              <PrivateRoute>
                <MuseumDetailPage />
              </PrivateRoute>
            } />
            <Route path="/museums/:museumName/mural" element={
              <PrivateRoute>
                <MuralView />
              </PrivateRoute>
            } />
            <Route path="/" element={<Navigate to="/museums" />} />
          </Routes>
          <ToastContainer position="top-right" autoClose={3000} />
        </div>
      </Router>
    </QueryClientProvider>
  );
}

export default App;