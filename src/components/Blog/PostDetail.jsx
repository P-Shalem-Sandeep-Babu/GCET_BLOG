import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaUser, FaCalendar, FaComment, FaHeart, FaEye, FaShare, FaBookmark, FaEdit, FaTrash } from 'react-icons/fa';
import { formatDate } from '../../utils/helpers.js';
import { useAuth } from '../../hooks/useAuth.js';
import Reactions from '../UI/Reactions.jsx';
import CommentSection from '../UI/CommentSection.jsx';
import api from '../../utils/api.js';

const PostDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user, isAuthenticated, isAdmin, isEditor, isContributor } = useAuth();
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await api.get(`/posts/${id}`);
        setPost(response.data);
        
        // Check if user liked this post
        if (isAuthenticated && response.data.likes.includes(user._id)) {
          setLiked(true);
        }
        
        // Check if user saved this post
        if (isAuthenticated && user.savedPosts?.includes(id)) {
          setSaved(true);
        }
      } catch (err) {
        setError('Failed to fetch post');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id, isAuthenticated, user]);

  const handleLike = async () => {
    if (!isAuthenticated) {
      alert('Please login to like posts');
      return;
    }

    try {
      const response = await api.post(`/posts/${id}/like`);
      setPost(response.data);
      setLiked(!liked);
    } catch (err) {
      console.error('Failed to like post:', err);
    }
  };

  const handleSave = async () => {
    if (!isAuthenticated) {
      alert('Please login to save posts');
      return;
    }

    try {
      const response = await api.post(`/posts/${id}/save`);
      setSaved(!saved);
      // Update user context if needed
    } catch (err) {
      console.error('Failed to save post:', err);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this post?')) {
      return;
    }

    try {
      await api.delete(`/posts/${id}`);
      window.location.href = '/posts';
    } catch (err) {
      console.error('Failed to delete post:', err);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="flex justify-center">
          <div className="loading-spinner"></div>
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Post not found</h2>
          <Link to="/posts" className="btn btn-primary">Back to Posts</Link>
        </div>
      </div>
    );
  }

  const isAuthor = isAuthenticated && post.author._id === user._id;
  const canEdit = isAuthor || isEditor || isAdmin;

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className={`badge ${post.status === 'published' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'}`}>
              {post.status}
            </span>
            
            <div className="flex flex-wrap gap-2 mt-2">
              {post.tags.map((tag, index) => (
                <span key={index} className="badge bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          
          {canEdit && (
            <div className="flex space-x-2">
              <Link to={`/edit-post/${post._id}`} className="btn btn-secondary flex items-center">
                <FaEdit className="mr-1" /> Edit
              </Link>
              {(isAuthor || isAdmin) && (
                <button onClick={handleDelete} className="btn bg-red-600 hover:bg-red-700 text-white flex items-center">
                  <FaTrash className="mr-1" /> Delete
                </button>
              )}
            </div>
          )}
        </div>
        
        <h1 className="text-3xl md:text-4xl font-bold mb-4">{post.title}</h1>
        
        <div className="flex flex-wrap items-center text-gray-600 dark:text-gray-400 mb-6">
          <div className="flex items-center mr-6 mb-2">
            <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center mr-2">
              <span className="font-semibold text-primary-800 dark:text-primary-200">
                {post.author?.name?.charAt(0).toUpperCase()}
              </span>
            </div>
            <span>{post.author?.name}</span>
          </div>
          
          <div className="flex items-center mr-6 mb-2">
            <FaCalendar className="mr-2" />
            <span>{formatDate(post.createdAt)}</span>
          </div>
          
          <div className="flex items-center mr-6 mb-2">
            <FaEye className="mr-2" />
            <span>{post.views} views</span>
          </div>
          
          <div className="flex items-center mb-2">
            <FaComment className="mr-2" />
            <span>{post.comments?.length || 0} comments</span>
          </div>
        </div>
      </div>
      
      {post.featuredImage && (
        <div className="mb-8 rounded-xl overflow-hidden">
          <img 
            src={post.featuredImage} 
            alt={post.title} 
            className="w-full h-auto max-h-[500px] object-cover"
          />
        </div>
      )}
      
      <div className="prose prose-lg dark:prose-invert max-w-none mb-12">
        <div dangerouslySetInnerHTML={{ __html: post.content }} />
      </div>
      
      <div className="flex flex-wrap justify-between items-center py-6 border-t border-b border-gray-200 dark:border-gray-700 mb-8">
        <div className="flex items-center space-x-4 mb-4 md:mb-0">
          <button 
            onClick={handleLike}
            className={`flex items-center space-x-1 px-4 py-2 rounded-full ${liked ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400' : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300'}`}
          >
            <FaHeart className={liked ? 'text-red-500' : ''} />
            <span>{post.likes?.length || 0}</span>
          </button>
          
          <button 
            onClick={handleSave}
            className={`flex items-center space-x-1 px-4 py-2 rounded-full ${saved ? 'bg-primary-100 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400' : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300'}`}
          >
            <FaBookmark className={saved ? 'text-primary-500' : ''} />
            <span>{saved ? 'Saved' : 'Save'}</span>
          </button>
          
          <button className="flex items-center space-x-1 px-4 py-2 rounded-full bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300">
            <FaShare />
            <span>Share</span>
          </button>
        </div>
        
        <Reactions postId={post._id} />
      </div>
      
      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Comments ({post.comments?.length || 0})</h2>
        <CommentSection postId={post._id} comments={post.comments} />
      </div>
      
      <div className="card p-6">
        <h3 className="text-xl font-bold mb-4">Related Articles</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Placeholder for related posts */}
          <div className="card p-4">
            <h4 className="font-bold mb-2">Related Post 1</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">Brief description of related post</p>
          </div>
          <div className="card p-4">
            <h4 className="font-bold mb-2">Related Post 2</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">Brief description of related post</p>
          </div>
          <div className="card p-4">
            <h4 className="font-bold mb-2">Related Post 3</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">Brief description of related post</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostDetail;