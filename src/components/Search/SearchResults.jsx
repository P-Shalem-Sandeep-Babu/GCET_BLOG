import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FaSearch, FaCalendar, FaUser } from 'react-icons/fa';
import PostCard from '../Blog/PostCard.jsx';
import { formatDate } from "../../utils/helpers.js";
import api from '../../utils/api.js';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalResults, setTotalResults] = useState(0);

  useEffect(() => {
    const fetchResults = async () => {
      if (!query) return;
      
      setLoading(true);
      try {
        const response = await api.get(`/search?q=${encodeURIComponent(query)}`);
        setResults(response.data.posts);
        setTotalResults(response.data.total);
      } catch (error) {
        console.error('Error fetching search results:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [query]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Search Results</h1>
        <div className="flex items-center text-gray-600 dark:text-gray-400">
          <FaSearch className="mr-2" />
          <span>
            {totalResults} result{totalResults !== 1 ? 's' : ''} for "{query}"
          </span>
        </div>
      </div>
      
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="loading-spinner"></div>
        </div>
      ) : results.length === 0 ? (
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold mb-4">No results found</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            We couldn't find any articles matching your search.
          </p>
          <div className="max-w-md mx-auto">
            <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-6">
              <h3 className="font-bold mb-2">Search tips:</h3>
              <ul className="text-left text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Try different keywords</li>
                <li>• Check your spelling</li>
                <li>• Use more general terms</li>
                <li>• Browse articles by category</li>
              </ul>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map(post => (
            <PostCard key={post._id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchResults;