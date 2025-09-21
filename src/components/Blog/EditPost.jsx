import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaSave, FaEye, FaUpload, FaMicrophone, FaMagic, FaTags } from 'react-icons/fa';
import { useAuth } from '../../hooks/useAuth.js';
import { useVoiceToText } from '../../hooks/useVoiceToText.jsx';
import { useAI } from '../../hooks/useAI.js';
import RichTextEditor from '../UI/RichTextEditor.jsx';
import MediaUploader from '../Media/MediaUploader.jsx';
import api from '../../utils/api.js';

const EditPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { isListening, transcript, startListening, stopListening, resetTranscript } = useVoiceToText();
  const { generateTags, loading: aiLoading } = useAI();
  
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    excerpt: '',
    tags: [],
    featuredImage: '',
    status: 'draft',
    scheduledAt: ''
  });
  
  const [originalData, setOriginalData] = useState(null);
  const [showMediaUploader, setShowMediaUploader] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [tagInput, setTagInput] = useState('');
  const [showVoiceInput, setShowVoiceInput] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await api.get(`/posts/${id}`);
        const postData = response.data;
        
        setFormData({
          title: postData.title,
          content: postData.content,
          excerpt: postData.excerpt || '',
          tags: postData.tags || [],
          featuredImage: postData.featuredImage || '',
          status: postData.status,
          scheduledAt: postData.scheduledAt || ''
        });
        
        setOriginalData(postData);
      } catch (err) {
        console.error('Error fetching post:', err);
        setError('Failed to load post');
      } finally {
        setFetchLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleContentChange = (content) => {
    setFormData({ ...formData, content });
  };

  const handleAddTag = () => {
    if (tagInput && !formData.tags.includes(tagInput)) {
      setFormData({
        ...formData,
        tags: [...formData.tags, tagInput]
      });
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter(tag => tag !== tagToRemove)
    });
  };

  const handleGenerateTags = async () => {
    if (!formData.content) return;
    
    const result = await generateTags(formData.content);
    if (result.tags) {
      setFormData({
        ...formData,
        tags: [...new Set([...formData.tags, ...result.tags])]
      });
    }
  };

  const handleSubmit = async (e, status) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const postData = {
        ...formData,
        status
      };
      
      await api.put(`/posts/${id}`, postData);
      
      if (status === 'published') {
        navigate(`/posts/${id}`);
      } else {
        navigate('/dashboard');
      }
    } catch (error) {
      console.error('Error updating post:', error);
      alert('Failed to update post');
    } finally {
      setLoading(false);
    }
  };

  const handleImageSelect = (imageUrl) => {
    setFormData({ ...formData, featuredImage: imageUrl });
    setShowMediaUploader(false);
  };

  useEffect(() => {
    if (transcript) {
      setFormData({
        ...formData,
        content: formData.content + ' ' + transcript
      });
    }
  }, [transcript]);

  if (fetchLoading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="flex justify-center">
          <div className="loading-spinner"></div>
        </div>
      </div>
    );
  }

  if (error || !originalData) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">{error || 'Post not found'}</h2>
          <button 
            onClick={() => navigate('/dashboard')} 
            className="btn btn-primary"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  // Check if user can edit this post
  const canEdit = 
    originalData.author._id === user._id || 
    user.role === 'editor' || 
    user.role === 'admin';

  if (!canEdit) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Access Denied</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            You don't have permission to edit this post.
          </p>
          <button 
            onClick={() => navigate('/dashboard')} 
            className="btn btn-primary"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Edit Article</h1>
        <p className="text-gray-600 dark:text-gray-400">Update your literary work</p>
      </div>
      
      <form onSubmit={(e) => handleSubmit(e, formData.status)}>
        <div className="bg-white dark:bg-dark-100 rounded-xl shadow-md p-6 mb-6">
          <div className="mb-6">
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Article Title
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="input"
              placeholder="Enter a compelling title for your article"
              required
            />
          </div>
          
          <div className="mb-6">
            <label htmlFor="excerpt" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Excerpt
            </label>
            <textarea
              id="excerpt"
              name="excerpt"
              value={formData.excerpt}
              onChange={handleChange}
              rows={2}
              className="input"
              placeholder="Brief summary of your article"
            />
          </div>
          
          <div className="mb-6">
            <div className="flex justify-between items-center mb-1">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Content
              </label>
              <div className="flex space-x-2">
                <button
                  type="button"
                  onClick={() => setShowVoiceInput(!showVoiceInput)}
                  className={`flex items-center text-sm px-3 py-1 rounded-full ${showVoiceInput ? 'bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300' : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'}`}
                >
                  <FaMicrophone className="mr-1" /> Voice Input
                </button>
              </div>
            </div>
            
            {showVoiceInput && (
              <div className="mb-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Voice to Text</span>
                  <div className="flex space-x-2">
                    <button
                      type="button"
                      onClick={isListening ? stopListening : startListening}
                      className={`btn ${isListening ? 'bg-red-600 hover:bg-red-700' : 'bg-primary-600 hover:bg-primary-700'} text-white`}
                    >
                      {isListening ? 'Stop' : 'Start'}
                    </button>
                    <button
                      type="button"
                      onClick={resetTranscript}
                      className="btn btn-secondary"
                    >
                      Reset
                    </button>
                  </div>
                </div>
                {isListening && (
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-400 mb-2">
                    <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse mr-2"></div>
                    Listening...
                  </div>
                )}
                <div className="text-sm bg-white dark:bg-gray-700 p-3 rounded min-h-[60px]">
                  {transcript || "Speak now..."}
                </div>
              </div>
            )}
            
            <RichTextEditor
              content={formData.content}
              onChange={handleContentChange}
              placeholder="Write your article content here..."
            />
          </div>
          
          <div className="mb-6">
            <div className="flex justify-between items-center mb-1">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Featured Image
              </label>
              <button
                type="button"
                onClick={() => setShowMediaUploader(!showMediaUploader)}
                className="btn btn-outline flex items-center text-sm"
              >
                <FaUpload className="mr-1" /> {formData.featuredImage ? 'Change' : 'Upload'}
              </button>
            </div>
            
            {formData.featuredImage ? (
              <div className="relative">
                <img 
                  src={formData.featuredImage} 
                  alt="Featured" 
                  className="w-full h-64 object-cover rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, featuredImage: '' })}
                  className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                >
                  ×
                </button>
              </div>
            ) : (
              <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg h-64 flex items-center justify-center bg-gray-50 dark:bg-gray-800">
                <p className="text-gray-500 dark:text-gray-400">No featured image selected</p>
              </div>
            )}
          </div>
          
          {showMediaUploader && (
            <div className="mb-6">
              <MediaUploader onImageSelect={handleImageSelect} />
            </div>
          )}
          
          <div className="mb-6">
            <div className="flex justify-between items-center mb-1">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Tags
              </label>
              <button
                type="button"
                onClick={handleGenerateTags}
                disabled={aiLoading || !formData.content}
                className="btn btn-outline flex items-center text-sm"
              >
                <FaMagic className="mr-1" /> {aiLoading ? 'Generating...' : 'Auto-generate'}
              </button>
            </div>
            
            <div className="flex mb-2">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                className="input rounded-r-none"
                placeholder="Add a tag"
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
              />
              <button
                type="button"
                onClick={handleAddTag}
                className="btn btn-primary rounded-l-none"
              >
                Add
              </button>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {formData.tags.map((tag, index) => (
                <div key={index} className="badge bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 flex items-center">
                  <span>{tag}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    className="ml-1 text-blue-800 dark:text-blue-200 hover:text-blue-600 dark:hover:text-blue-400"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="status" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Status
              </label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="input"
              >
                <option value="draft">Draft</option>
                <option value="pending">Submit for Review</option>
                {user.role === 'editor' || user.role === 'admin' ? (
                  <option value="published">Publish</option>
                ) : null}
              </select>
            </div>
            
            {(user.role === 'editor' || user.role === 'admin') && (
              <div>
                <label htmlFor="scheduledAt" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Schedule Publish (Optional)
                </label>
                <input
                  type="datetime-local"
                  id="scheduledAt"
                  name="scheduledAt"
                  value={formData.scheduledAt}
                  onChange={handleChange}
                  className="input"
                />
              </div>
            )}
          </div>
        </div>
        
        <div className="flex flex-wrap gap-4">
          <button
            type="submit"
            onClick={(e) => handleSubmit(e, 'draft')}
            disabled={loading}
            className="btn btn-secondary flex items-center"
          >
            <FaSave className="mr-2" /> {loading ? 'Saving...' : 'Save Draft'}
          </button>
          
          <button
            type="submit"
            onClick={(e) => handleSubmit(e, 'pending')}
            disabled={loading || !formData.title || !formData.content}
            className="btn btn-primary flex items-center"
          >
            <FaEye className="mr-2" /> {loading ? 'Submitting...' : 'Submit for Review'}
          </button>
          
          {(user.role === 'editor' || user.role === 'admin') && (
            <button
              type="submit"
              onClick={(e) => handleSubmit(e, 'published')}
              disabled={loading || !formData.title || !formData.content}
              className="btn bg-green-600 hover:bg-green-700 text-white flex items-center"
            >
              <FaEye className="mr-2" /> {loading ? 'Publishing...' : 'Publish Now'}
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default EditPost;