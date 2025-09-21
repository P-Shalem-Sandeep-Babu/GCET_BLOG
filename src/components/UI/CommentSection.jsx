import React, { useState, useEffect } from 'react';
import { FaReply, FaHeart, FaRegHeart, FaEllipsisH, FaTrash, FaFlag } from 'react-icons/fa';
import { useAuth } from '../../hooks/useAuth.js';
import { formatDate, getInitials } from '../../utils/helpers.js';
import api from '../../utils/api.js';

const CommentSection = ({ postId, comments: initialComments }) => {
  const { user, isAuthenticated } = useAuth();
  const [comments, setComments] = useState(initialComments || []);
  const [newComment, setNewComment] = useState('');
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyContent, setReplyContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [showMenu, setShowMenu] = useState(null);

  const handleSubmitComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setLoading(true);
    try {
      const response = await api.post(`/posts/${postId}/comments`, {
        content: newComment,
        parentCommentId: null
      });
      
      setComments([response.data, ...comments]);
      setNewComment('');
    } catch (error) {
      console.error('Error posting comment:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitReply = async (e, parentCommentId) => {
    e.preventDefault();
    if (!replyContent.trim()) return;

    setLoading(true);
    try {
      const response = await api.post(`/posts/${postId}/comments`, {
        content: replyContent,
        parentCommentId
      });
      
      // Update comments with the new reply
      const updatedComments = comments.map(comment => {
        if (comment._id === parentCommentId) {
          return {
            ...comment,
            replies: [...(comment.replies || []), response.data]
          };
        }
        return comment;
      });
      
      setComments(updatedComments);
      setReplyContent('');
      setReplyingTo(null);
    } catch (error) {
      console.error('Error posting reply:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLikeComment = async (commentId) => {
    if (!isAuthenticated) {
      alert('Please login to like comments');
      return;
    }

    try {
      const response = await api.post(`/comments/${commentId}/like`);
      
      // Update comments with the new like status
      const updatedComments = comments.map(comment => {
        if (comment._id === commentId) {
          return response.data;
        }
        
        // Check if the liked comment is a reply
        if (comment.replies) {
          const updatedReplies = comment.replies.map(reply => {
            if (reply._id === commentId) {
              return response.data;
            }
            return reply;
          });
          
          return {
            ...comment,
            replies: updatedReplies
          };
        }
        
        return comment;
      });
      
      setComments(updatedComments);
    } catch (error) {
      console.error('Error liking comment:', error);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Are you sure you want to delete this comment?')) {
      return;
    }

    try {
      await api.delete(`/comments/${commentId}`);
      
      // Remove the comment from state
      const updatedComments = comments.filter(comment => {
        if (comment._id === commentId) return false;
        
        if (comment.replies) {
          comment.replies = comment.replies.filter(reply => reply._id !== commentId);
        }
        
        return true;
      });
      
      setComments(updatedComments);
      setShowMenu(null);
    } catch (error) {
      console.error('Error deleting comment:', error);
    }
  };

  const handleReportComment = async (commentId) => {
    const reason = prompt('Please provide a reason for reporting this comment:');
    if (!reason) return;

    try {
      await api.post(`/comments/${commentId}/report`, { reason });
      alert('Comment has been reported');
      setShowMenu(null);
    } catch (error) {
      console.error('Error reporting comment:', error);
    }
  };

  const toggleMenu = (commentId) => {
    setShowMenu(showMenu === commentId ? null : commentId);
  };

  const Comment = ({ comment, isReply = false }) => {
    const isAuthor = isAuthenticated && user._id === comment.author._id;
    const canDelete = isAuthor || user?.role === 'admin';
    const hasLiked = comment.likes?.includes(user?._id);

    return (
      <div className={`${isReply ? 'ml-8 border-l-2 border-gray-200 dark:border-gray-700 pl-4' : ''} mb-4`}>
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
              {comment.status === 'reported' && (
                <span className="ml-2 badge bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
                  Reported
                </span>
              )}
            </div>
            
            <div className="text-gray-700 dark:text-gray-300 mb-2">
              {comment.content}
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={() => handleLikeComment(comment._id)}
                className={`flex items-center text-sm ${hasLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'}`}
              >
                {hasLiked ? <FaHeart className="mr-1" /> : <FaRegHeart className="mr-1" />}
                {comment.likes?.length || 0}
              </button>
              
              {!isReply && (
                <button
                  onClick={() => setReplyingTo(replyingTo === comment._id ? null : comment._id)}
                  className="flex items-center text-sm text-gray-500 hover:text-primary-600"
                >
                  <FaReply className="mr-1" /> Reply
                </button>
              )}
              
              <div className="relative">
                <button
                  onClick={() => toggleMenu(comment._id)}
                  className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                >
                  <FaEllipsisH />
                </button>
                
                {showMenu === comment._id && (
                  <div className="absolute right-0 mt-1 w-48 bg-white dark:bg-dark-200 rounded-md shadow-lg py-1 z-10">
                    {canDelete && (
                      <button
                        onClick={() => handleDeleteComment(comment._id)}
                        className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        <FaTrash className="inline mr-2" /> Delete
                      </button>
                    )}
                    <button
                      onClick={() => handleReportComment(comment._id)}
                      className="block w-full text-left px-4 py-2 text-sm text-yellow-600 hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      <FaFlag className="inline mr-2" /> Report
                    </button>
                  </div>
                )}
              </div>
            </div>
            
            {replyingTo === comment._id && (
              <form onSubmit={(e) => handleSubmitReply(e, comment._id)} className="mt-3">
                <div className="flex">
                  <input
                    type="text"
                    value={replyContent}
                    onChange={(e) => setReplyContent(e.target.value)}
                    placeholder="Write a reply..."
                    className="input rounded-r-none"
                    required
                  />
                  <button
                    type="submit"
                    disabled={loading || !replyContent.trim()}
                    className="btn btn-primary rounded-l-none"
                  >
                    Reply
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
        
        {/* Render replies */}
        {comment.replies && comment.replies.length > 0 && (
          <div className="mt-3">
            {comment.replies.map(reply => (
              <Comment key={reply._id} comment={reply} isReply={true} />
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div>
      <h3 className="text-xl font-bold mb-4">Comments ({comments.length})</h3>
      
      {isAuthenticated ? (
        <form onSubmit={handleSubmitComment} className="mb-6">
          <div className="flex">
            <input
              type="text"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Write a comment..."
              className="input rounded-r-none"
              required
            />
            <button
              type="submit"
              disabled={loading || !newComment.trim()}
              className="btn btn-primary rounded-l-none"
            >
              {loading ? 'Posting...' : 'Post'}
            </button>
          </div>
        </form>
      ) : (
        <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4 mb-6 text-center">
          <p className="text-gray-600 dark:text-gray-400">
            Please <a href="/login" className="text-primary-600 hover:underline">login</a> to leave a comment.
          </p>
        </div>
      )}
      
      <div className="space-y-4">
        {comments.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-center py-4">
            No comments yet. Be the first to comment!
          </p>
        ) : (
          comments.map(comment => (
            <Comment key={comment._id} comment={comment} />
          ))
        )}
      </div>
    </div>
  );
};

export default CommentSection;