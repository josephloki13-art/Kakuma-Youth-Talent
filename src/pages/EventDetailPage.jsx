// src/pages/TalentProfilePage.jsx
// Detailed talent profile page with media gallery, messaging, and booking
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { Button } from '../components/Common/Button';
import { ChatWindow } from '../components/Messaging/ChatWindow';
import { 
  FaArrowLeft, 
  FaMusic, 
  FaDrum,              // Changed from FaDance to FaDrum
  FaPaintBrush, 
  FaFutbol, 
  FaTheaterMasks,
  FaEnvelope,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaBirthdayCake,
  FaAward,
  FaVideo,
  FaShare,
  FaHeart,
  FaRegHeart,
  FaStar,
  FaRegStar,
  FaStarHalfAlt,
  FaPhone,
  FaGlobe,
  FaInstagram,
  FaTwitter,
  FaFacebook
} from 'react-icons/fa';

export default function TalentProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  
  // State management
  const [talent, setTalent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showChat, setShowChat] = useState(false);
  const [messages, setMessages] = useState([]);
  const [activeMedia, setActiveMedia] = useState(null);
  const [isLiked, setIsLiked] = useState(false);
  const [rating, setRating] = useState(0);
  const [userRating, setUserRating] = useState(0);
  const [reviews, setReviews] = useState([]);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingData, setBookingData] = useState({
    eventType: '',
    date: '',
    message: '',
    budget: '',
  });
  const [similarTalents, setSimilarTalents] = useState([]);
  
  // Category icons mapping - using FaDrum for dance
  const categoryIcons = {
    music: <FaMusic className="text-3xl" />,
    dance: <FaDrum className="text-3xl" />,        // Changed from FaDance
    art: <FaPaintBrush className="text-3xl" />,
    sports: <FaFutbol className="text-3xl" />,
    acting: <FaTheaterMasks className="text-3xl" />,
  };

  // Fetch talent data on component mount
  useEffect(() => {
    fetchTalentData();
    fetchReviews();
    fetchSimilarTalents();
    
    // Scroll to top when page loads
    window.scrollTo(0, 0);
  }, [id]);

  // Fetch talent profile
  const fetchTalentData = async () => {
    setLoading(true);
    try {
      const response = await api.talents.getById(id);
      setTalent(response.data);
      
      // Set default active media as first video or image
      if (response.data.videos && response.data.videos.length > 0) {
        setActiveMedia({ type: 'video', url: response.data.videos[0] });
      } else if (response.data.images && response.data.images.length > 0) {
        setActiveMedia({ type: 'image', url: response.data.images[0] });
      }
      
      // Check if user has liked this talent
      if (user) {
        const likeStatus = await api.talents.checkLike(id);
        setIsLiked(likeStatus.data.isLiked);
      }
    } catch (error) {
      console.error('Failed to fetch talent:', error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch reviews for this talent
  const fetchReviews = async () => {
    try {
      const response = await api.talents.getReviews(id);
      setReviews(response.data);
      
      // Calculate average rating
      if (response.data.length > 0) {
        const avg = response.data.reduce((sum, review) => sum + review.rating, 0) / response.data.length;
        setRating(avg);
      }
    } catch (error) {
      console.error('Failed to fetch reviews:', error);
    }
  };

  // Fetch similar talents based on category
  const fetchSimilarTalents = async () => {
    try {
      if (talent?.category) {
        const response = await api.talents.getSimilar(talent.category, id);
        setSimilarTalents(response.data.slice(0, 3));
      }
    } catch (error) {
      console.error('Failed to fetch similar talents:', error);
    }
  };

  // Handle like/unlike
  const handleLike = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    
    try {
      if (isLiked) {
        await api.talents.unlike(id);
        setIsLiked(false);
      } else {
        await api.talents.like(id);
        setIsLiked(true);
      }
    } catch (error) {
      console.error('Failed to like/unlike:', error);
    }
  };

  // Handle rating submission
  const handleRating = async (ratingValue) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    
    try {
      await api.talents.addReview(id, { rating: ratingValue, comment: '' });
      setUserRating(ratingValue);
      fetchReviews(); // Refresh reviews
    } catch (error) {
      console.error('Failed to submit rating:', error);
    }
  };

  // Handle booking request
  const handleBooking = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    
    try {
      await api.talents.requestBooking(id, bookingData);
      alert('Booking request sent successfully!');
      setShowBookingForm(false);
      setBookingData({
        eventType: '',
        date: '',
        message: '',
        budget: '',
      });
    } catch (error) {
      console.error('Failed to send booking request:', error);
      alert('Failed to send booking request. Please try again.');
    }
  };

  // Handle message sending
  const handleSendMessage = async (content) => {
    try {
      const response = await api.messages.sendMessage(id, content);
      setMessages([...messages, response.data]);
    } catch (error) {
      console.error('Failed to send message:', error);
    }
  };

  // Render stars for rating display
  const renderStars = (ratingValue, interactive = false, onStarClick = null) => {
    const stars = [];
    const fullStars = Math.floor(ratingValue);
    const hasHalfStar = ratingValue % 1 >= 0.5;
    
    for (let i = 1; i <= 5; i++) {
      if (interactive) {
        stars.push(
          <button
            key={i}
            onClick={() => onStarClick && onStarClick(i)}
            className="focus:outline-none transform hover:scale-110 transition-transform"
          >
            {i <= userRating ? (
              <FaStar className="text-yellow-400 text-xl" />
            ) : (
              <FaRegStar className="text-gray-300 text-xl" />
            )}
          </button>
        );
      } else {
        if (i <= fullStars) {
          stars.push(<FaStar key={i} className="text-yellow-400" />);
        } else if (i === fullStars + 1 && hasHalfStar) {
          stars.push(<FaStarHalfAlt key={i} className="text-yellow-400" />);
        } else {
          stars.push(<FaRegStar key={i} className="text-gray-300" />);
        }
      }
    }
    return stars;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-[#B35656] border-t-transparent"></div>
          <p className="mt-4 text-gray-600">Loading talent profile...</p>
        </div>
      </div>
    );
  }

  if (!talent) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 text-lg mb-4">Talent not found</p>
          <Button onClick={() => navigate('/talents')}>
            Back to Talents
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Back Button */}
      <button
        onClick={() => navigate('/talents')}
        className="flex items-center text-gray-600 hover:text-[#B35656] transition duration-200"
      >
        <FaArrowLeft className="mr-2" />
        Back to Talents
      </button>

      {/* Main Profile Section */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Cover Photo */}
        <div className="relative h-64 bg-gradient-to-r from-[#87B6BC] to-[#BED4CB]">
          {talent.coverPhoto && (
            <img 
              src={talent.coverPhoto} 
              alt="Cover" 
              className="w-full h-full object-cover"
            />
          )}
          
          {/* Profile Photo */}
          <div className="absolute -bottom-16 left-8">
            <div className="relative">
              <div className="w-32 h-32 rounded-full border-4 border-white bg-white overflow-hidden shadow-lg">
                {talent.profilePhoto ? (
                  <img 
                    src={talent.profilePhoto} 
                    alt={talent.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-[#BED4CB] flex items-center justify-center text-5xl text-[#87B6BC]">
                    {categoryIcons[talent.category?.toLowerCase()] || <FaMusic />}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Profile Info */}
        <div className="pt-20 pb-6 px-8">
          <div className="flex justify-between items-start flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-gray-900">{talent.name}</h1>
                <span className="bg-[#F6F09F] text-gray-700 px-3 py-1 rounded-full text-sm font-semibold">
                  {talent.category}
                </span>
              </div>
              
              <div className="flex items-center gap-4 text-gray-600 text-sm mb-3">
                <span className="flex items-center gap-1">
                  <FaBirthdayCake className="text-[#87B6BC]" />
                  {talent.age} years old
                </span>
                <span className="flex items-center gap-1">
                  <FaMapMarkerAlt className="text-[#B35656]" />
                  {talent.location}
                </span>
              </div>
              
              {/* Rating Display */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  {renderStars(rating)}
                </div>
                <span className="text-gray-600 text-sm">
                  ({reviews.length} {reviews.length === 1 ? 'review' : 'reviews'})
                </span>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex gap-3">
              {isAuthenticated && user?.id !== talent.id && (
                <>
                  <Button
                    onClick={() => setShowChat(!showChat)}
                    variant="outline"
                    className="flex items-center gap-2"
                  >
                    <FaEnvelope />
                    Message
                  </Button>
                  <Button
                    onClick={() => setShowBookingForm(true)}
                    variant="primary"
                    className="flex items-center gap-2"
                  >
                    <FaCalendarAlt />
                    Book Now
                  </Button>
                </>
              )}
              <button
                onClick={handleLike}
                className="p-2 rounded-full hover:bg-gray-100 transition duration-200"
              >
                {isLiked ? (
                  <FaHeart className="text-[#B35656] text-2xl" />
                ) : (
                  <FaRegHeart className="text-gray-400 text-2xl hover:text-[#B35656]" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Window */}
      {showChat && (
        <div className="fixed bottom-4 right-4 w-96 z-50 shadow-2xl">
          <ChatWindow
            recipient={talent}
            messages={messages}
            onSendMessage={handleSendMessage}
            onClose={() => setShowChat(false)}
          />
        </div>
      )}

      {/* Booking Form Modal */}
      {showBookingForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-gray-900">Book {talent.name}</h3>
                <button
                  onClick={() => setShowBookingForm(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
              
              <form onSubmit={handleBooking} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Event Type
                  </label>
                  <select
                    value={bookingData.eventType}
                    onChange={(e) => setBookingData({ ...bookingData, eventType: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#87B6BC]"
                    required
                  >
                    <option value="">Select event type</option>
                    <option value="concert">Concert/Performance</option>
                    <option value="workshop">Workshop</option>
                    <option value="private">Private Event</option>
                    <option value="competition">Competition</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Event Date
                  </label>
                  <input
                    type="date"
                    value={bookingData.date}
                    onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#87B6BC]"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Budget (KES)
                  </label>
                  <input
                    type="number"
                    placeholder="e.g., 5000"
                    value={bookingData.budget}
                    onChange={(e) => setBookingData({ ...bookingData, budget: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#87B6BC]"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Message
                  </label>
                  <textarea
                    rows="4"
                    placeholder={`Tell ${talent.name} about your event...`}
                    value={bookingData.message}
                    onChange={(e) => setBookingData({ ...bookingData, message: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#87B6BC]"
                    required
                  />
                </div>
                
                <Button type="submit" variant="primary" className="w-full">
                  Send Booking Request
                </Button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Bio and Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Bio Section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">About</h2>
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
              {talent.bio || `${talent.name} is a talented ${talent.category?.toLowerCase()} artist from Kakuma Refugee Camp. Passionate about sharing their art with the community and beyond.`}
            </p>
          </div>

          {/* Skills Section */}
          {talent.skills && talent.skills.length > 0 && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Skills & Expertise</h2>
              <div className="flex flex-wrap gap-2">
                {talent.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="bg-[#F6F09F] text-gray-700 px-3 py-1 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Media Gallery */}
          {(talent.videos?.length > 0 || talent.images?.length > 0 || talent.audio?.length > 0) && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Portfolio</h2>
              
              {/* Active Media Player */}
              {activeMedia && (
                <div className="mb-6 bg-gray-900 rounded-lg overflow-hidden">
                  {activeMedia.type === 'video' && (
                    <video
                      controls
                      className="w-full"
                      poster={talent.profilePhoto}
                    >
                      <source src={activeMedia.url} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  )}
                  {activeMedia.type === 'image' && (
                    <img src={activeMedia.url} alt="Portfolio" className="w-full" />
                  )}
                  {activeMedia.type === 'audio' && (
                    <div className="p-6">
                      <audio controls className="w-full">
                        <source src={activeMedia.url} type="audio/mpeg" />
                        Your browser does not support the audio element.
                      </audio>
                    </div>
                  )}
                </div>
              )}
              
              {/* Media Thumbnails */}
              <div className="grid grid-cols-4 gap-2">
                {talent.videos?.slice(0, 4).map((video, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveMedia({ type: 'video', url: video })}
                    className="relative group rounded-lg overflow-hidden aspect-video bg-gray-100"
                  >
                    <FaVideo className="absolute inset-0 m-auto text-gray-400 text-2xl" />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition"></div>
                  </button>
                ))}
                {talent.images?.slice(0, 4).map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveMedia({ type: 'image', url: image })}
                    className="rounded-lg overflow-hidden aspect-square"
                  >
                    <img src={image} alt="Thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Reviews Section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Reviews & Ratings</h2>
            
            {/* Rate this talent */}
            {isAuthenticated && user?.id !== talent.id && (
              <div className="mb-6 p-4 bg-[#F6F09F] rounded-lg">
                <p className="text-gray-700 mb-2">Rate this talent:</p>
                <div className="flex gap-1">
                  {renderStars(0, true, handleRating)}
                </div>
              </div>
            )}
            
            {/* Reviews List */}
            {reviews.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No reviews yet. Be the first to review!</p>
            ) : (
              <div className="space-y-4">
                {reviews.map((review, index) => (
                  <div key={index} className="border-b border-gray-200 pb-4 last:border-0">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-[#87B6BC] flex items-center justify-center text-white font-semibold">
                          {review.user?.name?.charAt(0) || 'U'}
                        </div>
                        <span className="font-semibold text-gray-900">{review.user?.name}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        {renderStars(review.rating)}
                      </div>
                    </div>
                    {review.comment && (
                      <p className="text-gray-700 mt-2">{review.comment}</p>
                    )}
                    <p className="text-xs text-gray-500 mt-2">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Sidebar */}
        <div className="space-y-6">
          {/* Contact Information */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
            <div className="space-y-3">
              {talent.phone && (
                <div className="flex items-center gap-3 text-gray-600">
                  <FaPhone className="text-[#87B6BC]" />
                  <span>{talent.phone}</span>
                </div>
              )}
              {talent.email && (
                <div className="flex items-center gap-3 text-gray-600">
                  <FaEnvelope className="text-[#B35656]" />
                  <span>{talent.email}</span>
                </div>
              )}
              {talent.website && (
                <div className="flex items-center gap-3 text-gray-600">
                  <FaGlobe className="text-[#F6F09F]" />
                  <a href={talent.website} target="_blank" rel="noopener noreferrer" className="text-[#87B6BC] hover:underline">
                    Personal Website
                  </a>
                </div>
              )}
            </div>
            
            {/* Social Links */}
            {(talent.social?.instagram || talent.social?.twitter || talent.social?.facebook) && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <h4 className="text-sm font-semibold text-gray-700 mb-3">Social Media</h4>
                <div className="flex gap-3">
                  {talent.social?.instagram && (
                    <a href={talent.social.instagram} target="_blank" rel="noopener noreferrer" className="text-[#87B6BC] hover:text-[#6e9aa1] text-xl">
                      <FaInstagram />
                    </a>
                  )}
                  {talent.social?.twitter && (
                    <a href={talent.social.twitter} target="_blank" rel="noopener noreferrer" className="text-[#87B6BC] hover:text-[#6e9aa1] text-xl">
                      <FaTwitter />
                    </a>
                  )}
                  {talent.social?.facebook && (
                    <a href={talent.social.facebook} target="_blank" rel="noopener noreferrer" className="text-[#87B6BC] hover:text-[#6e9aa1] text-xl">
                      <FaFacebook />
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Achievements */}
          {talent.achievements && talent.achievements.length > 0 && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <FaAward className="text-[#B35656]" />
                Achievements
              </h3>
              <ul className="space-y-2">
                {talent.achievements.map((achievement, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-700">
                    <span className="text-[#87B6BC] mt-1">•</span>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Similar Talents */}
          {similarTalents.length > 0 && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Similar Talents</h3>
              <div className="space-y-3">
                {similarTalents.map(similar => (
                  <div
                    key={similar.id}
                    onClick={() => navigate(`/talents/${similar.id}`)}
                    className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition duration-200"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#BED4CB] overflow-hidden">
                      {similar.profilePhoto ? (
                        <img src={similar.profilePhoto} alt={similar.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-xl text-[#87B6BC]">
                          {categoryIcons[similar.category?.toLowerCase()]}
                        </div>
                      )}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{similar.name}</p>
                      <p className="text-sm text-gray-500">{similar.category}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Share Profile */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <FaShare className="text-[#87B6BC]" />
              Share Profile
            </h3>
            <Button
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                alert('Profile link copied to clipboard!');
              }}
              variant="outline"
              className="w-full"
            >
              Copy Profile Link
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}