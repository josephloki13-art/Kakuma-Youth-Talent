// src/pages/EventsPage.jsx
// Event listing and management page
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { Button } from '../components/Common/Button';
import { FaCalendarAlt, FaMapMarkerAlt, FaPlus } from 'react-icons/fa';

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const isOrganizer = user?.role === 'organizer' || user?.role === 'admin';

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await api.events.getAll();
        setEvents(response.data);
      } catch (error) {
        console.error('Failed to fetch events:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-[#B35656] border-t-transparent"></div>
        <p className="mt-4 text-gray-600">Loading events...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header with Create Button */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Upcoming Events</h1>
          <p className="text-gray-600 mt-2">Discover and register for events in Kakuma</p>
        </div>
        {isOrganizer && (
          <Link to="/dashboard/organizer/create-event">
            <Button variant="primary" className="flex items-center gap-2">
              <FaPlus />
              Create New Event
            </Button>
          </Link>
        )}
      </div>

      {/* Events Grid */}
      {events.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-lg shadow-md">
          <div className="text-6xl mb-4">📅</div>
          <p className="text-gray-500 text-lg">No events scheduled yet. Check back soon!</p>
          {isOrganizer && (
            <Link to="/dashboard/organizer/create-event" className="inline-block mt-4 text-[#B35656] hover:underline">
              Be the first to create an event.
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map(event => (
            <div 
              key={event.id} 
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              {/* Event Image */}
              {event.imageUrl && (
                <img 
                  src={event.imageUrl} 
                  alt={event.title}
                  className="w-full h-48 object-cover"
                />
              )}
              
              {/* Event Content */}
              <div className="p-6">
                {/* Category Badge */}
                <span className="inline-block bg-[#F6F09F] text-gray-700 text-xs font-semibold px-2 py-1 rounded-full mb-3">
                  {event.category}
                </span>
                
                {/* Title */}
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {event.title}
                </h3>
                
                {/* Description */}
                <p className="text-gray-600 mb-4 line-clamp-2">
                  {event.description}
                </p>
                
                {/* Date */}
                <div className="flex items-center text-gray-500 text-sm mb-2">
                  <FaCalendarAlt className="mr-2 text-[#87B6BC]" />
                  {new Date(event.date).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </div>
                
                {/* Location */}
                <div className="flex items-center text-gray-500 text-sm mb-4">
                  <FaMapMarkerAlt className="mr-2 text-[#B35656]" />
                  {event.location}
                </div>
                
                {/* View Details Button */}
                <Link to={`/events/${event.id}`}>
                  <Button variant="outline" className="w-full">
                    View Details & Register
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}