import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaBook, FaClock, FaCheck, FaTimes, FaEdit, FaComment } from 'react-icons/fa';
import { useAuth } from '../../hooks/useAuth.js';
import api from '../../utils/api.js';

const EditorDashboard = () => {
  const { user } = useAuth();
  const [pendingPosts, setPendingPosts] = useState([]);
  const [publishedPosts, setPublishedPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Fetch pending posts
        const pendingResponse = await api.get('/editor/posts?status=pending&limit=10');
        setPendingPosts(pendingResponse.data.posts);
        
        // Fetch recently published posts
        const publishedResponse = await api.get('/editor/posts?status=published&limit=5');
        setPublishedPosts(publishedResponse.data.posts);
      } catch (error) {
        console.error('Error fetching editor dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const handleApprovePost = async (postId) => {
    try {
      await api.put(`/editor/posts/${postId}/approve`);
      // Move from pending to published
      const approvedPost = pendingPosts.find(post => post._id === postId);
      if (approvedPost) {
        setPendingPosts(pendingPosts.filter(post => post._id !== postId));
        setPublishedPosts([approvedPost, ...publishedPosts]);
      }
    } catch (error) {
      console.error('Error approving post:', error);
    }
  };

  const handleRequestChanges = async (postId) => {
    const feedback = prompt('Please provide feedback for requested changes:');
    if (!feedback) return;
    
    try {
      await api.put(`/editor/posts/${postId}/request-changes`, { feedback });
      // Remove from pending posts
      setPendingPosts(pendingPosts.filter(post => post._id !== postId));
    } catch (error) {
      console.error('Error requesting changes:', error);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Editor Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Review and manage article submissions.
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">Pending Review</h2>
            <span className="badge bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
              {pendingPosts.length} articles
            </span>
          </div>
          
          {loading ? (
            <div className="flex justify-center py-8">
              <div className="loading-spinner"></div>
            </div>
          ) : pendingPosts.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600 dark:text-gray-400">No articles pending review.</p>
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
                      <div className="flex flex-wrap gap-1 mt-2">
                        {post.tags.slice(0, 3).map((tag, index) => (
                          <span key={index} className="badge bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 text-xs">
                            {tag}
                          </span>
                        ))}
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
                        onClick={() => handleRequestChanges(post._id)}
                        className="btn bg-yellow-600 hover:bg-yellow-700 text-white p-2"
                        title="Request Changes"
                      >
                        <FaComment />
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
            <h2 className="text-xl font-bold">Recently Published</h2>
            <Link to="/posts" className="btn btn-outline text-sm">
              View All
            </Link>
          </div>
          
          {loading ? (
            <div className="flex justify-center py-8">
              <div className="loading-spinner"></div>
            </div>
          ) : publishedPosts.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600 dark:text-gray-400">No recently published articles.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {publishedPosts.map(post => (
                <div key={post._id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
                  <div className="flex justify-between">
                    <div>
                      <h3 className="font-medium">{post.title}</h3>
                      <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mt-1">
                        <span>By {post.author?.name}</span>
                        <span className="mx-2">•</span>
                        <span>{new Date(post.publishedAt || post.createdAt).toLocaleDateString()}</span>
                        <span className="mx-2">•</span>
                        <span>{post.views} views</span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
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
      </div>
      
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400">
              <FaClock className="text-xl" />
            </div>
            <div className="ml-4">
              <h2 className="text-lg font-semibold">Pending Review</h2>
              <p className="text-2xl font-bold">{pendingPosts.length}</p>
            </div>
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400">
              <FaCheck className="text-xl" />
            </div>
            <div className="ml-4">
              <h2 className="text-lg font-semibold">Published This Week</h2>
              <p className="text-2xl font-bold">{publishedPosts.length}</p>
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
              <p className="text-2xl font-bold">{pendingPosts.length + publishedPosts.length}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditorDashboard;