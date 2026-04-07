// src/pages/HomePage.jsx
// Landing page with hero section, featured content, events, and talents
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Common/Button';
import { 
  FaMusic, 
  FaDrum,
  FaPaintBrush, 
  FaFutbol, 
  FaTheaterMasks, 
  FaArrowRight,
  FaCalendarAlt,
  FaMapMarkerAlt
} from 'react-icons/fa';
import { demoEvents, demoTalents } from '../services/demoData';

export default function HomePage() {
  const categories = [
    { name: 'Music', icon: <FaMusic />, color: '#B35656' },
    { name: 'Dance', icon: <FaDrum />, color: '#87B6BC' },
    { name: 'Art', icon: <FaPaintBrush />, color: '#BED4CB' },
    { name: 'Sports', icon: <FaFutbol />, color: '#F6F09F' },
    { name: 'Acting', icon: <FaTheaterMasks />, color: '#B35656' },
  ];

  // Get upcoming events (only future events)
  const upcomingEvents = demoEvents
    .filter(event => new Date(event.date) > new Date())
    .slice(0, 3);

  // Get featured talents
  const featuredTalents = demoTalents.slice(0, 3);

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-[#87B6BC] to-[#BED4CB] p-12 text-center">
        <div className="relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Discover Hidden Talents in Kakuma
          </h1>
          <p className="text-xl text-white mb-8 max-w-2xl mx-auto">
            Empowering youth through talent discovery, event management, and community connection
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/talents">
              <Button variant="primary" className="text-lg px-8">
                Explore Talents
              </Button>
            </Link>
            <Link to="/register">
              <Button variant="outline" className="text-lg px-8 bg-white">
                Join as Talent
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section>
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Why Choose KYTH?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'Talent Discovery',
              description: 'Easily find talented youth in music, dance, art, sports, and acting',
              icon: '🎯',
            },
            {
              title: 'Event Management',
              description: 'Create, manage, and promote events seamlessly',
              icon: '📅',
            },
            {
              title: 'Community Connection',
              description: 'Connect with organizers, NGOs, and fellow artists',
              icon: '🤝',
            },
          ].map((feature, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 text-center"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Events Section */}
      <section>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-3">
            Upcoming Events
          </h2>
          <p className="text-gray-600">
            Don't miss out on exciting events happening near you
          </p>
        </div>
        
        {upcomingEvents.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {upcomingEvents.map(event => (
                <Link 
                  key={event.id} 
                  to={`/events/${event.id}`}
                  className="group"
                >
                  <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform group-hover:-translate-y-1">
                    {/* Event Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={event.imageUrl} 
                        alt={event.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute top-3 right-3 bg-[#B35656] text-white px-2 py-1 rounded-md text-xs font-semibold">
                        {event.category}
                      </div>
                    </div>
                    
                    {/* Event Details */}
                    <div className="p-5">
                      <h3 className="font-semibold text-gray-900 text-lg mb-2 line-clamp-1">
                        {event.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        {event.description}
                      </p>
                      
                      <div className="space-y-2">
                        <div className="flex items-center text-gray-500 text-sm">
                          <FaCalendarAlt className="mr-2 text-[#87B6BC]" />
                          <span>{new Date(event.date).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric'
                          })} at {event.time}</span>
                        </div>
                        <div className="flex items-center text-gray-500 text-sm">
                          <FaMapMarkerAlt className="mr-2 text-[#B35656]" />
                          <span>{event.location} - {event.venue}</span>
                        </div>
                      </div>
                      
                      <div className="mt-4">
                        <span className="text-[#87B6BC] text-sm font-medium group-hover:underline">
                          Learn more →
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            
            <div className="text-center mt-8">
              <Link to="/events">
                <Button variant="outline" className="px-8">
                  View All Events
                </Button>
              </Link>
            </div>
          </>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <p className="text-gray-500">No upcoming events at the moment. Check back soon!</p>
          </div>
        )}
      </section>

      {/* Featured Talents Section */}
      <section>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-3">
            Featured Talents
          </h2>
          <p className="text-gray-600">
            Discover amazing talents from the Kakuma community
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredTalents.map(talent => (
            <Link 
              key={talent.id} 
              to={`/talents/${talent.id}`}
              className="group"
            >
              <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform group-hover:-translate-y-1">
                {/* Talent Image */}
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={talent.profilePhoto} 
                    alt={talent.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <div className="text-white">
                      <h3 className="font-bold text-lg">{talent.name}</h3>
                      <p className="text-sm">{talent.age} years old</p>
                    </div>
                  </div>
                </div>
                
                {/* Talent Details */}
                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <span className="bg-[#F6F09F] text-gray-700 px-2 py-1 rounded-full text-xs font-semibold">
                      {talent.category}
                    </span>
                    <span className="text-gray-500 text-sm">{talent.location}</span>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {talent.bio}
                  </p>
                  
                  {/* Skills Tags */}
                  {talent.skills && talent.skills.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-3">
                      {talent.skills.slice(0, 2).map((skill, index) => (
                        <span 
                          key={index}
                          className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                      {talent.skills.length > 2 && (
                        <span className="text-xs text-gray-500">+{talent.skills.length - 2}</span>
                      )}
                    </div>
                  )}
                  
                  <div className="mt-2">
                    <span className="text-[#B35656] text-sm font-medium group-hover:underline">
                      View Profile →
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        <div className="text-center mt-8">
          <Link to="/talents">
            <Button variant="outline" className="px-8">
              View All Talents
            </Button>
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section>
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Explore by Category
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {categories.map((category, index) => (
            <Link
              key={index}
              to={`/talents?category=${category.name.toLowerCase()}`}
              className="group text-center p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div 
                className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-200"
                style={{ color: category.color }}
              >
                {category.icon}
              </div>
              <h3 className="font-semibold text-gray-700">{category.name}</h3>
              <p className="text-xs text-gray-500 mt-1">
                {category.name === 'Music' && '12 talents'}
                {category.name === 'Dance' && '8 talents'}
                {category.name === 'Art' && '6 talents'}
                {category.name === 'Sports' && '10 talents'}
                {category.name === 'Acting' && '5 talents'}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-to-r from-[#87B6BC] to-[#BED4CB] rounded-2xl p-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-white mb-2">45+</div>
            <div className="text-white/90">Talents Registered</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-white mb-2">12+</div>
            <div className="text-white/90">Events Hosted</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-white mb-2">8+</div>
            <div className="text-white/90">Categories</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-white mb-2">500+</div>
            <div className="text-white/90">Community Members</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#BED4CB] rounded-2xl p-12 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Ready to Showcase Your Talent?
        </h2>
        <p className="text-lg text-gray-700 mb-6">
          Join thousands of talented youth already on KYTH
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register">
            <Button variant="primary" className="text-lg px-8">
              Get Started Now
              <FaArrowRight className="inline ml-2" />
            </Button>
          </Link>
          <Link to="/talents">
            <Button variant="outline" className="text-lg px-8 bg-white">
              Browse Talents
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}