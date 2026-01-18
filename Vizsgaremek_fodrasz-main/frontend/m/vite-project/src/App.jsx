import React from 'react';
import { Routes, Route, Link, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './AuthContext.jsx';
import HomePage from './pages/HomePage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import BookingPage from './pages/BookingPage.jsx';
import MyAppointmentsPage from './pages/MyAppointmentsPage.jsx';

function Layout() {
  const { token, logout } = useAuth();

  return (
    <div className="app-container">
      <h1>Fodrász Időpontfoglaló</h1>
      <nav>
        <Link to="/">Kezdőlap</Link>
        {!token && <Link to="/login">Bejelentkezés</Link>}
        {!token && <Link to="/register">Regisztráció</Link>}
        {token && <Link to="/booking">Foglalás</Link>}
        {token && <Link to="/my-appointments">Foglalásaim</Link>}
        {token && (
          <button onClick={logout} style={{ marginLeft: '10px' }}>
            Kijelentkezés
          </button>
        )}
      </nav>
      <hr />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/login"
          element={!token ? <LoginPage /> : <Navigate to="/booking" />}
        />
        <Route
          path="/register"
          element={!token ? <RegisterPage /> : <Navigate to="/booking" />}
        />
        <Route
          path="/booking"
          element={token ? <BookingPage /> : <Navigate to="/login" />}
        />
        <Route
          path="/my-appointments"
          element={token ? <MyAppointmentsPage /> : <Navigate to="/login" />}
        />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Layout />
    </AuthProvider>
  );
}
