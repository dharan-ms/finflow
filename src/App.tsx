import React, { useState } from 'react';
import { DashboardProvider } from './context/DashboardContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import LoginPage from './pages/LoginPage';

const AUTH_KEY = 'finflow_logged_in';
const USER_KEY = 'finflow_user_email';
const USER_NAME_KEY = 'finflow_user_name';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(() => localStorage.getItem(AUTH_KEY) === 'true');
  const [userName, setUserName] = useState(() => localStorage.getItem(USER_NAME_KEY) || 'Admin');

  const handleLogin = (name: string, email: string) => {
    localStorage.setItem(AUTH_KEY, 'true');
    localStorage.setItem(USER_KEY, email);
    localStorage.setItem(USER_NAME_KEY, name);
    setUserName(name);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem(AUTH_KEY);
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(USER_NAME_KEY);
    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <DashboardProvider>
      <div className="min-h-screen bg-slate-50 dark:bg-black text-slate-900 dark:text-white font-sans transition-colors duration-300">
        <Sidebar />
        <div className="md:ml-20 lg:ml-64 min-h-screen flex flex-col">
          <Navbar onLogout={handleLogout} userName={userName} />
          <Dashboard />
        </div>
      </div>
    </DashboardProvider>
  );
};

export default App;
