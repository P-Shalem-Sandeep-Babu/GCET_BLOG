import React, { useState, useEffect } from 'react';
import { FaUser, FaEnvelope, FaCalendar, FaEdit, FaBook, FaEye, FaHeart, FaComment, FaTrophy, FaCog } from 'react-icons/fa';
import { useAuth } from '../hooks/useAuth.js';
import api from '../utils/api.js';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    bio: '',
    profileImage: ''
  });
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({
    posts: 0,
    views: 0,
    likes: 0,
    comments: 0
  });
  const [badges, setBadges] = useState([]);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        bio: user.bio || '',
        profileImage: user.profileImage || ''
      });
    }
  }, [user]);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        // Fetch user stats
        const statsResponse = await api.get('/users/stats');
        setStats(statsResponse.data);
        
        // Fetch user badges
        const badgesResponse = await api.get('/users/badges');
        setBadges(badgesResponse.data);
      } catch (error) {
        console.error('Error fetching user data:', error);
      }
    };

    if (user) {
      fetchUserData();
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await api.put('/users/profile', formData);
      updateUser(response.data.user);
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        bio: user.bio || '',
        profileImage: user.profileImage || ''
      });
    }
    setIsEditing(false);
  };

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Please login to view your profile</h2>
          <a href="/login" className="btn btn-primary">Login</a>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Your Profile</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Manage your account information and view your activity
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="card p-6 text-center">
            <div className="mb-4">
              {formData.profileImage ? (
                <img 
                  src={formData.profileImage} 
                  alt={formData.name} 
                  className="w-32 h-32 rounded-full mx-auto object-cover"
                />
              ) : (
                <div className="w-32 h-32 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center mx-auto">
                  <span className="text-4xl font-bold text-primary-800 dark:text-primary-200">
                    {user.name?.charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
            </div>
            
            <h2 className="text-xl font-bold mb-1">{user.name}</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">{user.email}</p>
            
            <div className="mb-4">
              <span className={`badge ${user.role === 'admin' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200' : user.role === 'editor' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'}`}>
                {user.role}
              </span>
            </div>
            
            <div className="flex justify-center space-x-2 mb-6">
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="btn btn-outline flex items-center"
              >
                <FaEdit className="mr-1" /> {isEditing ? 'Cancel' : 'Edit'}
              </button>
            </div>
            
            <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
              <div className="flex items-center text-gray-600 dark:text-gray-400 mb-2">
                <FaCalendar className="mr-2" />
                <span>Joined {new Date(user.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center text-gray-600 dark:text-gray-400">
                <FaTrophy className="mr-2" />
                <span>{badges.length} badges earned</span>
              </div>
            </div>
          </div>
          
          <div className="card p-6 mt-6">
            <h3 className="font-bold mb-4">Your Badges</h3>
            <div className="grid grid-cols-3 gap-3">
              {badges.map((badge, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 rounded-full bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center mx-auto mb-2">
                    <FaTrophy className="text-yellow-600 dark:text-yellow-400 text-xl" />
                  </div>
                  <p className="text-xs font-medium">{badge.name}</p>
                </div>
              ))}
              {badges.length === 0 && (
                <p className="text-gray-500 dark:text-gray-400 text-sm col-span-3 text-center py-2">
                  No badges earned yet. Keep contributing!
                </p>
              )}
            </div>
          </div>
        </div>
        
        <div className="lg:col-span-2">
          {isEditing ? (
            <div className="card p-6 mb-6">
              <h2 className="text-xl font-bold mb-4">Edit Profile</h2>
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="input"
                    required
                  />
                </div>
                
                <div className="mb-4">
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="input"
                    required
                    disabled
                  />
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Email cannot be changed
                  </p>
                </div>
                
                <div className="mb-4">
                  <label htmlFor="bio" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Bio
                  </label>
                  <textarea
                    id="bio"
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    rows={4}
                    className="input"
                    placeholder="Tell us about yourself..."
                  ></textarea>
                </div>
                
                <div className="mb-4">
                  <label htmlFor="profileImage" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Profile Image URL
                  </label>
                  <input
                    type="text"
                    id="profileImage"
                    name="profileImage"
                    value={formData.profileImage}
                    onChange={handleChange}
                    className="input"
                    placeholder="https://example.com/your-image.jpg"
                  />
                </div>
                
                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="btn btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-primary"
                  >
                    {loading ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="card p-6 mb-6">
              <h2 className="text-xl font-bold mb-4">About Me</h2>
              <div className="prose dark:prose-invert max-w-none">
                {user.bio ? (
                  <p>{user.bio}</p>
                ) : (
                  <p className="text-gray-500 dark:text-gray-400">
                    You haven't added a bio yet. Click "Edit" to add information about yourself.
                  </p>
                )}
              </div>
            </div>
          )}
          
          <div className="card p-6 mb-6">
            <h2 className="text-xl font-bold mb-4">Activity Stats</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg text-center">
                <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-1">
                  {stats.posts}
                </div>
                <div className="text-gray-600 dark:text-gray-400 flex items-center justify-center">
                  <FaBook className="mr-1" /> Articles
                </div>
              </div>
              
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg text-center">
                <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-1">
                  {stats.views}
                </div>
                <div className="text-gray-600 dark:text-gray-400 flex items-center justify-center">
                  <FaEye className="mr-1" /> Views
                </div>
              </div>
              
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg text-center">
                <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-1">
                  {stats.likes}
                </div>
                <div className="text-gray-600 dark:text-gray-400 flex items-center justify-center">
                  <FaHeart className="mr-1" /> Likes
                </div>
              </div>
              
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg text-center">
                <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-1">
                  {stats.comments}
                </div>
                <div className="text-gray-600 dark:text-gray-400 flex items-center justify-center">
                  <FaComment className="mr-1" /> Comments
                </div>
              </div>
            </div>
          </div>
          
          <div className="card p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Account Settings</h2>
              <FaCog className="text-gray-500" />
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg">
                <div>
                  <h3 className="font-medium">Change Password</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Update your account password</p>
                </div>
                <button className="btn btn-outline text-sm">Change</button>
              </div>
              
              <div className="flex justify-between items-center p-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg">
                <div>
                  <h3 className="font-medium">Notification Preferences</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Manage email notifications</p>
                </div>
                <button className="btn btn-outline text-sm">Manage</button>
              </div>
              
              <div className="flex justify-between items-center p-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg">
                <div>
                  <h3 className="font-medium">Privacy Settings</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Control your profile visibility</p>
                </div>
                <button className="btn btn-outline text-sm">Manage</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;