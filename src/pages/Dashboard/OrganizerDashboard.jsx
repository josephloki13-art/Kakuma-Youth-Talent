// src/pages/Dashboard/OrganizerDashboard.jsx
// Event organizer dashboard for managing events
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { Button } from '../../components/Common/Button';
import { FaPlus, FaEdit, FaTrash, FaCalendarAlt, FaUsers } from 'react-icons/fa';

export default function OrganizerDashboard() {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    venue: '',
    category: '',
    imageUrl: '',
  });

  useEffect(() => {
    fetchMyEvents();
  }, []);

  const fetchMyEvents = async () => {
    try {
      const response = await api.events.getAll({ organizerId: user?.id });
      setEvents(response.data);
    } catch (error) {
      console.error('Failed to fetch events:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateEvent = async (e) => {
    e.preventDefault();
    try {
      await api.events.create(formData);
      setShowCreateForm(false);
      setFormData({
        title: '',
        description: '',
        date: '',
        time: '',
        location: '',
        venue: '',
        category: '',
        imageUrl: '',
      });
      fetchMyEvents();
    } catch (error) {
      console.error('Failed to create event:', error);
    }
  };

  const handleDeleteEvent = async (eventId) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      try {
        await api.events.delete(eventId);
        fetchMyEvents();
      } catch (error) {
        console.error('Failed to delete event:', error);
      }
    }
  };

  const categories = ['Music', 'Dance', 'Art', 'Sports', 'Acting', 'Workshop', 'Conference'];

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-[#B35656] border-t-transparent"></div>
        <p className="mt-4 text-gray-600">Loading your events...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Events</h1>
          <p className="text-gray-600 mt-2">Manage and promote your events</p>
        </div>
        <Button
          onClick={() => setShowCreateForm(!showCreateForm)}
          variant="primary"
          className="flex items-center gap-2"
        >
          <FaPlus />
          {showCreateForm ? 'Cancel' : 'Create New Event'}
        </Button>
      </div>

      {/* Create Event Form */}
      {showCreateForm && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Create New Event</h2>
          <form onSubmit={handleCreateEvent} className="space-y-4">
            <input
              type="text"
              placeholder="Event Title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#87B6BC]"
              required
            />
            <textarea
              placeholder="Event Description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows="3"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#87B6BC]"
              required
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="date"
                placeholder="Date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#87B6BC]"
                required
              />
              <input
                type="time"
                placeholder="Time"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#87B6BC]"
                required
              />
              <input
                type="text"
                placeholder="Location (Zone)"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#87B6BC]"
                required
              />
              <input
                type="text"
                placeholder="Venue"
                value={formData.venue}
                onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#87B6BC]"
                required
              />
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#87B6BC]"
                required
              >
                <option value="">Select Category</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <input
                type="url"
                placeholder="Image URL (optional)"
                value={formData.imageUrl}
                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#87B6BC]"
              />
            </div>
            <Button type="submit" variant="primary" className="w-full">
              Create Event
            </Button>
          </form>
        </div>
      )}

      {/* Events List */}
      {events.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <div className="text-6xl mb-4">📅</div>
          <p className="text-gray-500 text-lg">You haven't created any events yet.</p>
          <Button
            onClick={() => setShowCreateForm(true)}
            variant="primary"
            className="mt-4"
          >
            Create Your First Event
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {events.map(event => (
            <div key={event.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="md:flex">
                {event.imageUrl && (
                  <div className="md:w-1/3">
                    <img src={event.imageUrl} alt={event.title} className="h-48 w-full object-cover md:h-full" />
                  </div>
                )}
                <div className="p-6 md:w-2/3">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="inline-block bg-[#F6F09F] text-gray-700 text-xs font-semibold px-2 py-1 rounded-full mb-2">
                        {event.category}
                      </span>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{event.title}</h3>
                      <p className="text-gray-600 mb-3">{event.description}</p>
                      <div className="space-y-1 text-sm text-gray-500">
                        <p className="flex items-center">
                          <FaCalendarAlt className="mr-2 text-[#87B6BC]" />
                          {new Date(event.date).toLocaleDateString()} at {event.time}
                        </p>
                        <p className="flex items-center">
                          <FaUsers className="mr-2 text-[#B35656]" />
                          {event.location} - {event.venue}
                        </p>
                      </div>
                      <div className="mt-4 flex space-x-2">
                        <Link to={`/events/${event.id}`}>
                          <Button variant="outline">View Details</Button>
                        </Link>
                        <Button variant="danger" onClick={() => handleDeleteEvent(event.id)}>
                          <FaTrash />
                        </Button>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                        event.isApproved 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {event.isApproved ? 'Approved' : 'Pending Approval'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}