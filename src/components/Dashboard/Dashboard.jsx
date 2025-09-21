import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaPlus, FaEdit, FaEye, FaChartLine, FaClock, FaBook, FaUserFriends, FaTrophy } from 'react-icons/fa';
import { useAuth } from '../../hooks/useAuth.js';
import api from '../../utils/api.js';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    posts: 0,
    published: 0,
    drafts: 0,
    pending: 0,
    views: 0,
    comments: 0
  });
  const [recentPosts, setRecentPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Fetch user stats
        const statsResponse = await api.get('/users/stats');
        setStats(statsResponse.data);
        
        // Fetch recent posts
        const postsResponse = await api.get('/posts/my-posts?limit=5');
        setRecentPosts(postsResponse.data.posts);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Welcome back, {user?.name}! Here's what's happening with your articles.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400">
              <FaBook className="text-xl" />
            </div>
            <div className="ml-4">
              <h2 className="text-lg font-semibold">Total Articles</h2>
              <p className="text-2xl font-bold">{stats.posts}</p>
            </div>
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400">
              <FaEye className="text-xl" />
            </div>
            <div className="ml-4">
              <h2 className="text-lg font-semibold">Published</h2>
              <p className="text-2xl font-bold">{stats.published}</p>
            </div>
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400">
              <FaClock className="text-xl" />
            </div>
            <div className="ml-4">
              <h2 className="text-lg font-semibold">Pending Review</h2>
              <p className="text-2xl font-bold">{stats.pending}</p>
            </div>
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
              <FaChartLine className="text-xl" />
            </div>
            <div className="ml-4">
              <h2 className="text-lg font-semibold">Total Views</h2>
              <p className="text-2xl font-bold">{stats.views}</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="card p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Recent Articles</h2>
              <Link to="/posts" className="btn btn-outline text-sm">
                View All
              </Link>
            </div>
            
            {loading ? (
              <div className="flex justify-center py-8">
                <div className="loading-spinner"></div>
              </div>
            ) : recentPosts.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-600 dark:text-gray-400 mb-4">You haven't created any articles yet.</p>
                <Link to="/create-post" className="btn btn-primary">
                  Create Your First Article
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {recentPosts.map(post => (
                  <div key={post._id} className="flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
                    <div>
                      <h3 className="font-medium">{post.title}</h3>
                      <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mt-1">
                        <span className={`badge ${post.status === 'published' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : post.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'}`}>
                          {post.status}
                        </span>
                        <span className="mx-2">•</span>
                        <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                        <span className="mx-2">•</span>
                        <span>{post.views} views</span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Link to={`/posts/${post._id}`} className="btn btn-outline p-2">
                        <FaEye />
                      </Link>
                      <Link to={`/edit-post/${post._id}`} className="btn btn-outline p-2">
                        <FaEdit />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        
        <div>
          <div className="card p-6 mb-6">
            <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Link to="/create-post" className="btn btn-primary w-full flex items-center justify-center">
                <FaPlus className="mr-2" /> New Article
              </Link>
              <Link to="/profile" className="btn btn-secondary w-full flex items-center justify-center">
                <FaUserFriends className="mr-2" /> Edit Profile
              </Link>
              {(user.role === 'editor' || user.role === 'admin') && (
                <Link to="/editor-dashboard" className="btn btn-outline w-full flex items-center justify-center">
                  <FaEdit className="mr-2" /> Review Submissions
                </Link>
              )}
              {user.role === 'admin' && (
                <Link to="/admin-dashboard" className="btn btn-outline w-full flex items-center justify-center">
                  <FaTrophy className="mr-2" /> Admin Panel
                </Link>
              )}
            </div>
          </div>
          
          <div className="card p-6">
            <h2 className="text-xl font-bold mb-4">Contributor Stats</h2>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium">Articles Published</span>
                  <span className="text-sm font-medium">{stats.published}</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-primary-600 h-2 rounded-full" 
                    style={{ width: `${Math.min(100, stats.published * 20)}%` }}
                  ></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium">Total Views</span>
                  <span className="text-sm font-medium">{stats.views}</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-green-600 h-2 rounded-full" 
                    style={{ width: `${Math.min(100, stats.views / 10)}%` }}
                  ></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium">Comments Received</span>
                  <span className="text-sm font-medium">{stats.comments}</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full" 
                    style={{ width: `${Math.min(100, stats.comments * 10)}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;