import React from 'react';
import { FaUser, FaCalendar, FaHeart, FaRegHeart, FaReply, FaEllipsisH } from 'react-icons/fa';
import { formatDate, getInitials } from '../../utils/helpers.js';

const Comment = ({ comment, onLike, onReply, onDelete, onReport, isLiked, showMenu, toggleMenu }) => {
  return (
    <div className="mb-4">
      <div className="flex items-start">
        <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center mr-3 flex-shrink-0">
          <span className="font-semibold text-primary-800 dark:text-primary-200">
            {getInitials(comment.author.name)}
          </span>
        </div>
        
        <div className="flex-grow">
          <div className="flex items-center mb-1">
            <span className="font-medium">{comment.author.name}</span>
            <span className="mx-2 text-gray-400">•</span>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {formatDate(comment.createdAt)}
            </span>
          </div>
          
          <div className="text-gray-700 dark:text-gray-300 mb-2">
            {comment.content}
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={() => onLike(comment._id)}
              className={`flex items-center text-sm ${isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'}`}
            >
              {isLiked ? <FaHeart className="mr-1" /> : <FaRegHeart className="mr-1" />}
              {comment.likes?.length || 0}
            </button>
            
            <button
              onClick={() => onReply(comment._id)}
              className="flex items-center text-sm text-gray-500 hover:text-primary-600"
            >
              <FaReply className="mr-1" /> Reply
            </button>
            
            <button
              onClick={() => toggleMenu(comment._id)}
              className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            >
              <FaEllipsisH />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Comment;