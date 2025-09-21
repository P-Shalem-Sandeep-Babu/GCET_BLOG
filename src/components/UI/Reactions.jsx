import React, { useState } from 'react';
import { FaRegSmile, FaRegFrown, FaRegMeh, FaRegLaughSquint, FaRegHeart } from 'react-icons/fa';
import api from '../../utils/api.js';

const Reactions = ({ postId }) => {
  const [userReaction, setUserReaction] = useState(null);
  const [reactions, setReactions] = useState({
    like: 0,
    love: 0,
    laugh: 0,
    sad: 0,
    angry: 0
  });

  const handleReaction = async (type) => {
    try {
      const response = await api.post(`/posts/${postId}/react`, { type });
      setReactions(response.data.reactions);
      setUserReaction(response.data.userReaction);
    } catch (error) {
      console.error('Error adding reaction:', error);
    }
  };

  const reactionTypes = [
    { type: 'like', icon: <FaRegSmile className="text-yellow-500" />, label: 'Like' },
    { type: 'love', icon: <FaRegHeart className="text-red-500" />, label: 'Love' },
    { type: 'laugh', icon: <FaRegLaughSquint className="text-green-500" />, label: 'Laugh' },
    { type: 'sad', icon: <FaRegFrown className="text-blue-500" />, label: 'Sad' },
    { type: 'angry', icon: <FaRegMeh className="text-purple-500" />, label: 'Angry' },
  ];

  return (
    <div className="flex space-x-1">
      {reactionTypes.map(({ type, icon, label }) => (
        <button
          key={type}
          onClick={() => handleReaction(type)}
          className={`flex items-center space-x-1 px-2 py-1 rounded-full text-sm ${
            userReaction === type 
              ? 'bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300' 
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
          }`}
          title={label}
        >
          {icon}
          <span>{reactions[type]}</span>
        </button>
      ))}
    </div>
  );
};

export default Reactions;