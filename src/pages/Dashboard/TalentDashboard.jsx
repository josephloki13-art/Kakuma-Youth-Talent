// src/pages/Dashboard/TalentDashboard.jsx
// Talent dashboard for managing profile and media
import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { Button } from '../../components/Common/Button';
import { Input } from '../../components/Common/Input';
import { FaUpload, FaMusic, FaVideo, FaImage, FaCertificate } from 'react-icons/fa';

export default function TalentDashboard() {
  const { user, updateProfile } = useAuth();
  const [profile, setProfile] = useState(user);
  const [editing, setEditing] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    age: user?.age || '',
    location: user?.location || '',
    category: user?.category || '',
    skills: user?.skills?.join(', ') || '',
  });

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      const skillsArray = formData.skills.split(',').map(s => s.trim());
      await updateProfile({ ...formData, skills: skillsArray });
      setEditing(false);
    } catch (error) {
      console.error('Failed to update profile:', error);
    }
  };

  const handleFileUpload = async (type, files) => {
    setUploading(true);
    try {
      const formData = new FormData();
      Array.from(files).forEach(file => {
        formData.append('media', file);
        formData.append('type', type);
      });
      await api.talents.uploadMedia(user.id, formData);
      alert('Files uploaded successfully!');
    } catch (error) {
      console.error('Upload failed:', error);
      alert('Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-[#87B6BC] to-[#BED4CB] rounded-lg shadow-md p-8 text-white">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold">{user?.name}</h1>
            <p className="text-lg mt-2">{user?.email}</p>
            {user?.category && (
              <span className="inline-block bg-[#F6F09F] text-gray-700 px-3 py-1 rounded-full text-sm mt-2">
                {user.category}
              </span>
            )}
          </div>
          <Button
            variant="outline"
            onClick={() => setEditing(!editing)}
            className="bg-white text-[#B35656]"
          >
            {editing ? 'Cancel' : 'Edit Profile'}
          </Button>
        </div>
      </div>

      {/* Profile Edit Form */}
      {editing && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Edit Profile</h2>
          <form onSubmit={handleUpdateProfile} className="space-y-4">
            <Input
              label="Full Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
            <Input
              label="Age"
              type="number"
              value={formData.age}
              onChange={(e) => setFormData({ ...formData, age: e.target.value })}
            />
            <Input
              label="Location"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              placeholder="Zone 1, Zone 2, etc."
            />
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#87B6BC]"
            >
              <option value="">Select Category</option>
              <option value="Music">Music</option>
              <option value="Dance">Dance</option>
              <option value="Art">Art</option>
              <option value="Sports">Sports</option>
              <option value="Acting">Acting</option>
            </select>
            <textarea
              label="Bio"
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              placeholder="Tell us about yourself and your talents..."
              rows="4"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#87B6BC]"
            />
            <Input
              label="Skills (comma-separated)"
              value={formData.skills}
              onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
              placeholder="Singing, Dancing, Drawing, etc."
            />
            <Button type="submit" variant="primary" className="w-full">
              Save Changes
            </Button>
          </form>
        </div>
      )}

      {/* Media Upload Section */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Upload Media</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <label className="cursor-pointer block">
              <FaImage className="text-3xl text-[#87B6BC] mx-auto mb-2" />
              <span className="text-gray-700">Profile Photo</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleFileUpload('photo', e.target.files)}
                disabled={uploading}
              />
            </label>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <label className="cursor-pointer block">
              <FaVideo className="text-3xl text-[#B35656] mx-auto mb-2" />
              <span className="text-gray-700">Videos</span>
              <input
                type="file"
                accept="video/*"
                multiple
                className="hidden"
                onChange={(e) => handleFileUpload('video', e.target.files)}
                disabled={uploading}
              />
            </label>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <label className="cursor-pointer block">
              <FaMusic className="text-3xl text-[#F6F09F] mx-auto mb-2" />
              <span className="text-gray-700">Audio</span>
              <input
                type="file"
                accept="audio/*"
                multiple
                className="hidden"
                onChange={(e) => handleFileUpload('audio', e.target.files)}
                disabled={uploading}
              />
            </label>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <label className="cursor-pointer block">
              <FaCertificate className="text-3xl text-green-500 mx-auto mb-2" />
              <span className="text-gray-700">Certificates</span>
              <input
                type="file"
                accept=".pdf,.jpg,.png"
                multiple
                className="hidden"
                onChange={(e) => handleFileUpload('certificate', e.target.files)}
                disabled={uploading}
              />
            </label>
          </div>
        </div>
        {uploading && (
          <p className="text-center text-gray-600 mt-4">Uploading files...</p>
        )}
      </div>

      {/* Portfolio Section */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">My Portfolio</h2>
        <div className="bg-white rounded-lg shadow-md p-6 text-center text-gray-500">
          Your uploaded media will appear here
        </div>
      </div>
    </div>
  );
}