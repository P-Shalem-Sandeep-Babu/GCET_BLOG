import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaUsers, FaBook, FaChartLine, FaComments, FaCog, FaUserPlus, FaEdit, FaTrash, FaCheck, FaTimes } from 'react-icons/fa';
import { useAuth } from '../../hooks/useAuth.js';
import api from '../../utils/api.js';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    users: 0,
    posts: 0,
    published: 0,
    pending: 0,
    comments: 0,
    views: 0
  });
  const [recentUsers, setRecentUsers] = useState([]);
  const [pendingPosts, setPendingPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Fetch admin stats
        const statsResponse = await api.get('/admin/stats');
        setStats(statsResponse.data);
        
        // Fetch recent users
        const usersResponse = await api.get('/admin/users?limit=5');
        setRecentUsers(usersResponse.data.users);
        
        // Fetch pending posts
        const postsResponse = await api.get('/admin/posts?status=pending&limit=5');
        setPendingPosts(postsResponse.data.posts);
      } catch (error) {
        console.error('Error fetching admin dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const handleApprovePost = async (postId) => {
    try {
      await api.put(`/admin/posts/${postId}/approve`);
      // Remove from pending posts
      setPendingPosts(pendingPosts.filter(post => post._id !== postId));
      // Update stats
      setStats({
        ...stats,
        pending: stats.pending - 1,
        published: stats.published + 1
      });
    } catch (error) {
      console.error('Error approving post:', error);
    }
  };

  const handleRejectPost = async (postId) => {
    try {
      await api.put(`/admin/posts/${postId}/reject`);
      // Remove from pending posts
      setPendingPosts(pendingPosts.filter(post => post._id !== postId));
      // Update stats
      setStats({
        ...stats,
        pending: stats.pending - 1
      });
    } catch (error) {
      console.error('Error rejecting post:', error);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Manage users, content, and site settings.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
              <FaUsers className="text-xl" />
            </div>
            <div className="ml-4">
              <h2 className="text-lg font-semibold">Total Users</h2>
              <p className="text-2xl font-bold">{stats.users}</p>
            </div>
          </div>
        </div>
        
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
              <FaChartLine className="text-xl" />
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
              <FaComments className="text-xl" />
            </div>
            <div className="ml-4">
              <h2 className="text-lg font-semibold">Comments</h2>
              <p className="text-2xl font-bold">{stats.comments}</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">Pending Articles</h2>
            <Link to="/editor-dashboard" className="btn btn-outline text-sm">
              View All
            </Link>
          </div>
          
          {loading ? (
            <div className="flex justify-center py-8">
              <div className="loading-spinner"></div>
            </div>
          ) : pendingPosts.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600 dark:text-gray-400">No pending articles to review.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {pendingPosts.map(post => (
                <div key={post._id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
                  <div className="flex justify-between">
                    <div>
                      <h3 className="font-medium">{post.title}</h3>
                      <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mt-1">
                        <span>By {post.author?.name}</span>
                        <span className="mx-2">•</span>
                        <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => handleApprovePost(post._id)}
                        className="btn bg-green-600 hover:bg-green-700 text-white p-2"
                        title="Approve"
                      >
                        <FaCheck />
                      </button>
                      <button 
                        onClick={() => handleRejectPost(post._id)}
                        className="btn bg-red-600 hover:bg-red-700 text-white p-2"
                        title="Reject"
                      >
                        <FaTimes />
                      </button>
                      <Link to={`/posts/${post._id}`} className="btn btn-outline p-2" title="View">
                        <FaEdit />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        
        <div className="card p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">Recent Users</h2>
            <Link to="/admin/users" className="btn btn-outline text-sm">
              View All
            </Link>
          </div>
          
          {loading ? (
            <div className="flex justify-center py-8">
              <div className="loading-spinner"></div>
            </div>
          ) : recentUsers.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600 dark:text-gray-400">No recent users.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {recentUsers.map(user => (
                <div key={user._id} className="flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center mr-3">
                      <span className="font-semibold text-primary-800 dark:text-primary-200">
                        {user.name?.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-medium">{user.name}</h3>
                      <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                        <span className={`badge ${user.role === 'admin' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200' : user.role === 'editor' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'}`}>
                          {user.role}
                        </span>
                        <span className="mx-2">•</span>
                        <span>{new Date(user.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Link to={`/admin/users/${user._id}`} className="btn btn-outline p-2" title="Edit">
                      <FaEdit />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      
      <div className="mt-8 card p-6">
        <h2 className="text-xl font-bold mb-6">Admin Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link to="/admin/users/create" className="btn btn-primary flex items-center justify-center">
            <FaUserPlus className="mr-2" /> Create User
          </Link>
          <Link to="/admin/settings" className="btn btn-secondary flex items-center justify-center">
            <FaCog className="mr-2" /> Site Settings
          </Link>
          <Link to="/admin/backups" className="btn btn-outline flex items-center justify-center">
            <FaCog className="mr-2" /> Backup & Restore
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;