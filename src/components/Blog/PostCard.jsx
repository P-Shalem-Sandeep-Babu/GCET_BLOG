import React from 'react';
import { Link } from 'react-router-dom';
import { FaUser, FaCalendar, FaComment, FaHeart, FaEye, FaBookmark } from 'react-icons/fa';
import { formatDate, truncateText } from '../../utils/helpers.js';

const PostCard = ({ post }) => {
  return (
    <div className="card overflow-hidden transition-transform duration-300 hover:-translate-y-1">
      {post.featuredImage && (
        <div className="h-48 overflow-hidden">
          <img 
            src={post.featuredImage} 
            alt={post.title} 
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>
      )}
      
      <div className="p-6">
        <div className="flex justify-between items-center mb-3">
          <span className={`badge ${post.status === 'published' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'}`}>
            {post.status}
          </span>
          
          <div className="flex space-x-2">
            {post.tags.slice(0, 2).map((tag, index) => (
              <span key={index} className="badge bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                {tag}
              </span>
            ))}
          </div>
        </div>
        
        <h3 className="text-xl font-bold mb-2 line-clamp-2">
          <Link to={`/posts/${post._id}`} className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
            {post.title}
          </Link>
        </h3>
        
        <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
          {truncateText(post.excerpt || post.content, 120)}
        </p>
        
        <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400">
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <FaUser className="mr-1" />
              <span>{post.author?.name}</span>
            </div>
            <div className="flex items-center">
              <FaCalendar className="mr-1" />
              <span>{formatDate(post.createdAt)}</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="flex items-center">
              <FaEye className="mr-1" />
              <span>{post.views}</span>
            </div>
            <div className="flex items-center">
              <FaHeart className="mr-1" />
              <span>{post.likes?.length || 0}</span>
            </div>
            <div className="flex items-center">
              <FaComment className="mr-1" />
              <span>{post.comments?.length || 0}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostCard;