import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaBook, FaUser, FaCalendar, FaArrowRight, FaStar, FaQuoteLeft } from 'react-icons/fa';
import PostCard from '../components/Blog/PostCard.jsx';
import { formatDate } from '../utils/helpers.js';
import api from '../utils/api.js';

const Home = () => {
  const [featuredPosts, setFeaturedPosts] = useState([]);
  const [recentPosts, setRecentPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        // Fetch featured posts
        const featuredResponse = await api.get('/posts?featured=true&limit=3');
        setFeaturedPosts(featuredResponse.data.posts);
        
        // Fetch recent posts
        const recentResponse = await api.get('/posts?limit=6');
        setRecentPosts(recentResponse.data.posts);
      } catch (error) {
        console.error('Error fetching posts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-purple-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              GCET Literary Club Blog
            </h1>
            <p className="text-xl mb-8 text-primary-100">
              A platform for creative expression, literary discussions, and showcasing the writing talents of GCET students.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/posts" className="btn bg-white text-primary-600 hover:bg-gray-100 font-semibold">
                Explore Articles
              </Link>
              <Link to="/about" className="btn btn-outline border-white text-white hover:bg-white hover:text-primary-600">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      <section className="py-16 bg-gray-50 dark:bg-dark-200">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Articles</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Discover our most celebrated literary works and thought-provoking discussions.
            </p>
          </div>
          
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="loading-spinner"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredPosts.map(post => (
                <div key={post._id} className="card overflow-hidden transition-transform duration-300 hover:-translate-y-1">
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
                      <span className="badge bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
                        <FaStar className="inline mr-1" /> Featured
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
                      {post.excerpt || post.content.substring(0, 120)}...
                    </p>
                    
                    <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400">
                      <div className="flex items-center">
                        <FaUser className="mr-1" />
                        <span>{post.author?.name}</span>
                      </div>
                      <div className="flex items-center">
                        <FaCalendar className="mr-1" />
                        <span>{formatDate(post.createdAt)}</span>
                      </div>
                    </div>
                    
                    <Link 
                      to={`/posts/${post._id}`} 
                      className="mt-4 inline-flex items-center text-primary-600 dark:text-primary-400 hover:underline"
                    >
                      Read More <FaArrowRight className="ml-2" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Recent Articles */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl font-bold mb-2">Recent Articles</h2>
              <p className="text-gray-600 dark:text-gray-400">
                Latest contributions from our talented writers.
              </p>
            </div>
            <Link to="/posts" className="btn btn-outline">
              View All Articles
            </Link>
          </div>
          
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="loading-spinner"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentPosts.map(post => (
                <PostCard key={post._id} post={post} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Join Our Literary Community</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-primary-100">
            Share your creative writing, engage in literary discussions, and connect with fellow literature enthusiasts.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/register" className="btn bg-white text-primary-600 hover:bg-gray-100 font-semibold">
              Become a Contributor
            </Link>
            <Link to="/contact" className="btn btn-outline border-white text-white hover:bg-white hover:text-primary-600">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-16 bg-gray-50 dark:bg-dark-200">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">What Our Writers Say</h2>
              <p className="text-gray-600 dark:text-gray-400">
                Hear from our talented contributors about their experience.
              </p>
            </div>
            
            <div className="card p-8 relative">
              <FaQuoteLeft className="text-primary-600 text-4xl absolute top-6 left-6 opacity-20" />
              <div className="relative z-10">
                <p className="text-lg italic mb-6 text-gray-700 dark:text-gray-300">
                  "The GCET Literary Club Blog has provided me with a platform to express my creativity and share my thoughts with a community that appreciates literature. It's been an incredible journey of growth and learning."
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center mr-4">
                    <span className="font-semibold text-primary-800 dark:text-primary-200">AS</span>
                  </div>
                  <div>
                    <h4 className="font-bold">Ananya Sharma</h4>
                    <p className="text-gray-600 dark:text-gray-400">English Literature Student</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;