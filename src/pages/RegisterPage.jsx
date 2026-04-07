// src/pages/RegisterPage.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Input } from '../components/Common/Input';
import { Button } from '../components/Common/Button';
import { FaUser, FaEnvelope, FaLock } from 'react-icons/fa';
import { demoTalents, initializeDemoData } from '../services/demoData';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'talent', // talent, organizer, viewer
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // Initialize demo data
  initializeDemoData();

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name) newErrors.name = 'Full name is required';
    else if (formData.name.length < 3) newErrors.name = 'Name must be at least 3 characters';
    
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    
    if (!formData.role) newErrors.role = 'Please select a role';
    
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);
    try {
      // DEMO REGISTRATION
      const talents = JSON.parse(localStorage.getItem('demoTalents')) || [];

      // Check if email already exists
      if (talents.some(t => t.email === formData.email)) {
        throw new Error('Email already registered');
      }

      // Create new demo talent object
      const newTalent = {
        id: `talent-${Date.now()}`,
        name: formData.name,
        email: formData.email,
        password: formData.password, // store password for demo login
        category: formData.role === 'talent' ? 'Uncategorized' : formData.role,
        age: null,
        location: 'Zone 1',
        bio: '',
        skills: [],
        profilePhoto: 'https://picsum.photos/200/200',
        coverPhoto: 'https://picsum.photos/1200/400',
        images: [],
        videos: [],
        achievements: [],
        phone: '',
        social: {},
        isApproved: true
      };

      talents.push(newTalent);
      localStorage.setItem('demoTalents', JSON.stringify(talents));

      // Optional: auto-login demo user
      register({
        email: newTalent.email,
        password: newTalent.password,
        role: newTalent.role || 'talent'
      });

      navigate('/'); // redirect to homepage
    } catch (error) {
      setErrors({ general: error.message || 'Registration failed. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const roles = [
    { value: 'talent', label: 'Talent', description: 'Showcase your skills and get discovered' },
    { value: 'organizer', label: 'Event Organizer', description: 'Create and manage events' },
  ];

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-lg shadow-lg">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900">Join KYTH</h2>
          <p className="mt-2 text-gray-600">Create your account to get started</p>
        </div>

        {errors.general && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative">
            {errors.general}
          </div>
        )}

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <Input
              label="Full Name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              error={errors.name}
              icon={<FaUser />}
              placeholder="John Doe"
            />

            <Input
              label="Email Address"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
              icon={<FaEnvelope />}
              placeholder="you@example.com"
            />

            <Input
              label="Password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              error={errors.password}
              icon={<FaLock />}
              placeholder="••••••••"
            />

            <Input
              label="Confirm Password"
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              error={errors.confirmPassword}
              icon={<FaLock />}
              placeholder="••••••••"
            />

            {/* Role Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                I want to join as:
              </label>
              <div className="space-y-2">
                {roles.map(role => (
                  <label
                    key={role.value}
                    className={`flex items-start p-3 border rounded-lg cursor-pointer transition duration-200 ${
                      formData.role === role.value
                        ? 'border-[#B35656] bg-[#F6F09F]'
                        : 'border-gray-300 hover:border-[#87B6BC]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value={role.value}
                      checked={formData.role === role.value}
                      onChange={handleChange}
                      className="mt-1 mr-3"
                    />
                    <div>
                      <div className="font-semibold text-gray-900">{role.label}</div>
                      <div className="text-sm text-gray-600">{role.description}</div>
                    </div>
                  </label>
                ))}
              </div>
              {errors.role && (
                <p className="mt-1 text-sm text-red-600">{errors.role}</p>
              )}
            </div>
          </div>

          <Button type="submit" variant="primary" isLoading={isLoading} className="w-full">
            Create Account
          </Button>

          <div className="text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <Link to="/login" className="font-medium text-[#B35656] hover:text-[#9a4545]">
                Sign in
              </Link>
            </p>
            <p className="mt-2 text-xs text-gray-500">
              Demo User Password: <strong>demo123</strong>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}