// src/pages/Dashboard/AdminDashboard.jsx
// Admin dashboard with statistics and management features
import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { Button } from '../../components/Common/Button';
import { 
  FaUsers, 
  FaCalendarAlt, 
  FaMusic, 
  FaCheckCircle, 
  FaTimesCircle,
  FaUserCheck,
  FaUserTimes
} from 'react-icons/fa';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [pendingUsers, setPendingUsers] = useState([]);
  const [pendingEvents, setPendingEvents] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [statsRes, usersRes, eventsRes] = await Promise.all([
        api.admin.getDashboardStats(),
        api.admin.getAllUsers(),
        api.admin.getAllEvents(),
      ]);
      
      setStats(statsRes.data);
      setPendingUsers(usersRes.data.filter(u => !u.isApproved));
      setPendingEvents(eventsRes.data.filter(e => !e.isApproved));
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApproveUser = async (userId) => {
    try {
      await api.admin.approveUser(userId);
      setPendingUsers(pendingUsers.filter(u => u.id !== userId));
    } catch (error) {
      console.error('Failed to approve user:', error);
    }
  };

  const handleRejectUser = async (userId) => {
    try {
      await api.admin.rejectUser(userId);
      setPendingUsers(pendingUsers.filter(u => u.id !== userId));
    } catch (error) {
      console.error('Failed to reject user:', error);
    }
  };

  const handleApproveEvent = async (eventId) => {
    try {
      await api.admin.approveEvent(eventId);
      setPendingEvents(pendingEvents.filter(e => e.id !== eventId));
    } catch (error) {
      console.error('Failed to approve event:', error);
    }
  };

  const handleRejectEvent = async (eventId) => {
    try {
      await api.admin.rejectEvent(eventId);
      setPendingEvents(pendingEvents.filter(e => e.id !== eventId));
    } catch (error) {
      console.error('Failed to reject event:', error);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-[#B35656] border-t-transparent"></div>
        <p className="mt-4 text-gray-600">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome back, {user?.name}
        </h1>
        <p className="text-gray-600 mt-2">
          Manage users, events, and platform activities
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Users</p>
              <p className="text-2xl font-bold text-gray-900">{stats?.totalUsers || 0}</p>
            </div>
            <FaUsers className="text-3xl text-[#87B6BC]" />
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Talents</p>
              <p className="text-2xl font-bold text-gray-900">{stats?.totalTalents || 0}</p>
            </div>
            <FaMusic className="text-3xl text-[#B35656]" />
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Events</p>
              <p className="text-2xl font-bold text-gray-900">{stats?.totalEvents || 0}</p>
            </div>
            <FaCalendarAlt className="text-3xl text-[#F6F09F]" />
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Pending Approvals</p>
              <p className="text-2xl font-bold text-gray-900">
                {pendingUsers.length + pendingEvents.length}
              </p>
            </div>
            <FaCheckCircle className="text-3xl text-green-500" />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          <button
            onClick={() => setActiveTab('overview')}
            className={`pb-4 px-1 font-medium ${
              activeTab === 'overview'
                ? 'border-b-2 border-[#B35656] text-[#B35656]'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('pendingUsers')}
            className={`pb-4 px-1 font-medium ${
              activeTab === 'pendingUsers'
                ? 'border-b-2 border-[#B35656] text-[#B35656]'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Pending Users ({pendingUsers.length})
          </button>
          <button
            onClick={() => setActiveTab('pendingEvents')}
            className={`pb-4 px-1 font-medium ${
              activeTab === 'pendingEvents'
                ? 'border-b-2 border-[#B35656] text-[#B35656]'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Pending Events ({pendingEvents.length})
          </button>
        </nav>
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === 'overview' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
            <div className="space-y-4">
              <p className="text-gray-600">Dashboard overview coming soon...</p>
            </div>
          </div>
        )}

        {activeTab === 'pendingUsers' && (
          <div className="space-y-4">
            {pendingUsers.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-8 text-center">
                <FaCheckCircle className="text-5xl text-green-500 mx-auto mb-3" />
                <p className="text-gray-600">No pending user approvals</p>
              </div>
            ) : (
              pendingUsers.map(user => (
                <div key={user.id} className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">{user.name}</h4>
                      <p className="text-gray-600 text-sm">{user.email}</p>
                      <p className="text-gray-500 text-sm mt-1">Role: {user.role}</p>
                      <p className="text-gray-500 text-sm">Joined: {new Date(user.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="flex space-x-2">
                      <Button
                        variant="success"
                        onClick={() => handleApproveUser(user.id)}
                        className="flex items-center gap-1"
                      >
                        <FaUserCheck />
                        Approve
                      </Button>
                      <Button
                        variant="danger"
                        onClick={() => handleRejectUser(user.id)}
                        className="flex items-center gap-1"
                      >
                        <FaUserTimes />
                        Reject
                      </Button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'pendingEvents' && (
          <div className="space-y-4">
            {pendingEvents.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-8 text-center">
                <FaCheckCircle className="text-5xl text-green-500 mx-auto mb-3" />
                <p className="text-gray-600">No pending event approvals</p>
              </div>
            ) : (
              pendingEvents.map(event => (
                <div key={event.id} className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">{event.title}</h4>
                      <p className="text-gray-600 text-sm mt-1">{event.description}</p>
                      <p className="text-gray-500 text-sm mt-2">
                        📅 {new Date(event.date).toLocaleDateString()} • 📍 {event.location}
                      </p>
                      <p className="text-gray-500 text-sm">Organizer: {event.organizer?.name || 'Unknown'}</p>
                    </div>
                    <div className="flex space-x-2">
                      <Button
                        variant="success"
                        onClick={() => handleApproveEvent(event.id)}
                      >
                        Approve
                      </Button>
                      <Button
                        variant="danger"
                        onClick={() => handleRejectEvent(event.id)}
                      >
                        Reject
                      </Button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}