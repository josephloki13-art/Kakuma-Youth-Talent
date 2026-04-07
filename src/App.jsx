// src/App.jsx
// Main application component with routing setup
import { Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Layout/Navbar';
import { Footer } from './components/Layout/Footer';
import { initializeDemoData } from './services/demoData';

// Page imports
import HomePage from './pages/HomePage';
import TalentsPage from './pages/TalentsPage';
import TalentProfilePage from './pages/TalentProfilePage';
import EventsPage from './pages/EventsPage';
import EventDetailPage from './pages/EventDetailPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AdminDashboard from './pages/Dashboard/AdminDashboard';
import OrganizerDashboard from './pages/Dashboard/OrganizerDashboard';
import TalentDashboard from './pages/Dashboard/TalentDashboard';
import NotFoundPage from './pages/NotFoundPage';

// Initialize demo data when the app starts
initializeDemoData();

function App() {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#F6F09F' }}>
      <Navbar />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/talents" element={<TalentsPage />} />
          <Route path="/talents/:id" element={<TalentProfilePage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/events/:id" element={<EventDetailPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          
          {/* Protected Dashboard Routes */}
          <Route path="/dashboard/admin" element={<AdminDashboard />} />
          <Route path="/dashboard/organizer" element={<OrganizerDashboard />} />
          <Route path="/dashboard/talent" element={<TalentDashboard />} />
          
          {/* 404 Route */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;