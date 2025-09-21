import React, { useState, useEffect } from 'react';
import { FaFilter, FaSearch, FaPlus } from 'react-icons/fa';
import PostCard from './PostCard.jsx';
import { useAuth } from '../../hooks/useAuth.js';
import api from '../../utils/api.js';

const PostList = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    status: 'published',
    tag: '',
    search: '',
    page: 1,
    limit: 6
  });
  const [totalPages, setTotalPages] = useState(1);
  const { isContributor } = useAuth();

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        Object.entries(filters).forEach(([key, value]) => {
          if (value) params.append(key, value);
        });
        
        const response = await api.get(`/posts?${params.toString()}`);
        setPosts(response.data.posts);
        setTotalPages(response.data.totalPages);
      } catch (err) {
        setError('Failed to fetch posts');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [filters]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value, page: 1 }));
  };

  const handlePageChange = (page) => {
    setFilters(prev => ({ ...prev, page }));
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Literary Articles</h1>
          <p className="text-gray-600 dark:text-gray-400">Discover creative writing and literary discussions</p>
        </div>
        
        {isContributor && (
          <a href="/create-post" className="btn btn-primary flex items-center mt-4 md:mt-0">
            <FaPlus className="mr-2" /> New Article
          </a>
        )}
      </div>
      
      <div className="bg-white dark:bg-dark-100 rounded-xl shadow-md p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-grow">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FaSearch className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search articles..."
              className="input pl-10"
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
            />
          </div>
          
          <div className="flex gap-4">
            <select
              className="input"
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
            >
              <option value="published">Published</option>
              <option value="draft">Drafts</option>
              <option value="pending">Pending Review</option>
              <option value="all">All</option>
            </select>
            
            <select
              className="input"
              value={filters.tag}
              onChange={(e) => handleFilterChange('tag', e.target.value)}
            >
              <option value="">All Tags</option>
              <option value="fiction">Fiction</option>
              <option value="poetry">Poetry</option>
              <option value="essay">Essay</option>
              <option value="review">Review</option>
              <option value="interview">Interview</option>
            </select>
          </div>
        </div>
      </div>
      
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="loading-spinner"></div>
        </div>
      ) : error ? (
        <div className="text-center py-12">
          <p className="text-red-500 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="btn btn-primary"
          >
            Try Again
          </button>
        </div>
      ) : posts.length === 0 ? (
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold mb-4">No articles found</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Try adjusting your filters or be the first to create an article.
          </p>
          {isContributor && (
            <a href="/create-post" className="btn btn-primary">
              Create New Article
            </a>
          )}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {posts.map(post => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
          
          {totalPages > 1 && (
            <div className="flex justify-center space-x-2">
              <button 
                onClick={() => handlePageChange(filters.page - 1)}
                disabled={filters.page === 1}
                className="btn btn-secondary disabled:opacity-50"
              >
                Previous
              </button>
              
              <div className="flex items-center space-x-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`w-10 h-10 rounded-full ${filters.page === page ? 'bg-primary-600 text-white' : 'btn btn-secondary'}`}
                  >
                    {page}
                  </button>
                ))}
              </div>
              
              <button 
                onClick={() => handlePageChange(filters.page + 1)}
                disabled={filters.page === totalPages}
                className="btn btn-secondary disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default PostList;