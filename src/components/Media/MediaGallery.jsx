import React, { useState, useEffect } from 'react';
import { FaSearch, FaFilter, FaTrash, FaDownload, FaEye, FaTimes } from 'react-icons/fa';
import api from '../../utils/api.js';

const MediaGallery = ({ onSelect, multiple = false }) => {
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedItems, setSelectedItems] = useState([]);
  const [filters, setFilters] = useState({
    type: '',
    search: '',
    page: 1,
    limit: 12
  });
  const [totalPages, setTotalPages] = useState(1);
  const [showPreview, setShowPreview] = useState(null);

  useEffect(() => {
    const fetchMedia = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        Object.entries(filters).forEach(([key, value]) => {
          if (value) params.append(key, value);
        });
        
        const response = await api.get(`/media?${params.toString()}`);
        setMedia(response.data.media);
        setTotalPages(response.data.totalPages);
      } catch (error) {
        console.error('Error fetching media:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMedia();
  }, [filters]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value, page: 1 }));
  };

  const handlePageChange = (page) => {
    setFilters(prev => ({ ...prev, page }));
  };

  const handleSelectItem = (item) => {
    if (multiple) {
      if (selectedItems.includes(item._id)) {
        setSelectedItems(selectedItems.filter(id => id !== item._id));
      } else {
        setSelectedItems([...selectedItems, item._id]);
      }
    } else {
      if (onSelect) {
        onSelect(item.url);
      }
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this media file?')) {
      return;
    }

    try {
      await api.delete(`/media/${id}`);
      setMedia(media.filter(item => item._id !== id));
    } catch (error) {
      console.error('Error deleting media:', error);
    }
  };

  const handleConfirmSelection = () => {
    if (onSelect && multiple) {
      const selectedMedia = media.filter(item => selectedItems.includes(item._id));
      onSelect(selectedMedia.map(item => item.url));
    }
  };

  return (
    <div className="bg-white dark:bg-dark-100 rounded-xl shadow-md p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <h2 className="text-xl font-bold mb-4 md:mb-0">Media Library</h2>
        
        <div className="flex flex-wrap gap-2">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FaSearch className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search media..."
              className="input pl-10"
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
            />
          </div>
          
          <select
            className="input"
            value={filters.type}
            onChange={(e) => handleFilterChange('type', e.target.value)}
          >
            <option value="">All Types</option>
            <option value="image">Images</option>
            <option value="video">Videos</option>
            <option value="audio">Audio</option>
            <option value="document">Documents</option>
          </select>
        </div>
      </div>
      
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="loading-spinner"></div>
        </div>
      ) : media.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400 mb-6">No media files found.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-6">
            {media.map(item => (
              <div 
                key={item._id} 
                className={`border rounded-lg overflow-hidden cursor-pointer transition-all ${
                  selectedItems.includes(item._id) ? 'ring-2 ring-primary-500' : 'border-gray-200 dark:border-gray-700 hover:shadow-md'
                }`}
                onClick={() => handleSelectItem(item)}
              >
                <div className="aspect-square bg-gray-100 dark:bg-gray-800 flex items-center justify-center overflow-hidden">
                  {item.type === 'image' ? (
                    <img 
                      src={item.url} 
                      alt={item.name} 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-center p-4">
                      <div className="text-4xl mb-2">
                        {item.type === 'video' ? '🎬' : item.type === 'audio' ? '🎵' : '📄'}
                      </div>
                      <p className="text-sm truncate">{item.name}</p>
                    </div>
                  )}
                </div>
                
                <div className="p-2 bg-white dark:bg-gray-800">
                  <p className="text-sm truncate" title={item.name}>{item.name}</p>
                  <div className="flex justify-between items-center mt-1">
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {(item.size / 1024).toFixed(1)} KB
                    </span>
                    <div className="flex space-x-1">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowPreview(item);
                        }}
                        className="p-1 text-gray-500 hover:text-primary-600"
                        title="Preview"
                      >
                        <FaEye size={12} />
                      </button>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(item._id);
                        }}
                        className="p-1 text-gray-500 hover:text-red-600"
                        title="Delete"
                      >
                        <FaTrash size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {totalPages > 1 && (
            <div className="flex justify-center space-x-2 mb-6">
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
      
      {multiple && selectedItems.length > 0 && (
        <div className="flex justify-between items-center pt-4 border-t border-gray-200 dark:border-gray-700">
          <span>{selectedItems.length} item(s) selected</span>
          <div className="flex space-x-2">
            <button 
              onClick={() => setSelectedItems([])}
              className="btn btn-secondary"
            >
              Clear Selection
            </button>
            <button 
              onClick={handleConfirmSelection}
              className="btn btn-primary"
            >
              Use Selected
            </button>
          </div>
        </div>
      )}
      
      {showPreview && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-dark-100 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-auto">
            <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
              <h3 className="text-lg font-semibold">{showPreview.name}</h3>
              <button 
                onClick={() => setShowPreview(null)}
                className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
              >
                <FaTimes />
              </button>
            </div>
            
            <div className="p-4">
              {showPreview.type === 'image' ? (
                <img 
                  src={showPreview.url} 
                  alt={showPreview.name} 
                  className="max-w-full max-h-[70vh] mx-auto"
                />
              ) : showPreview.type === 'video' ? (
                <video 
                  src={showPreview.url} 
                  controls 
                  className="max-w-full max-h-[70vh] mx-auto"
                />
              ) : showPreview.type === 'audio' ? (
                <audio 
                  src={showPreview.url} 
                  controls 
                  className="w-full"
                />
              ) : (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">📄</div>
                  <p className="text-lg">Document Preview</p>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">{showPreview.name}</p>
                  <a 
                    href={showPreview.url} 
                    download={showPreview.name}
                    className="btn btn-primary"
                  >
                    <FaDownload className="inline mr-2" /> Download
                  </a>
                </div>
              )}
            </div>
            
            <div className="p-4 border-t border-gray-200 dark:border-gray-700 flex justify-between">
              <div>
                <p><strong>Type:</strong> {showPreview.type}</p>
                <p><strong>Size:</strong> {(showPreview.size / 1024).toFixed(2)} KB</p>
                <p><strong>Uploaded:</strong> {new Date(showPreview.createdAt).toLocaleDateString()}</p>
              </div>
              <a 
                href={showPreview.url} 
                download={showPreview.name}
                className="btn btn-primary self-end"
              >
                <FaDownload className="inline mr-2" /> Download
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MediaGallery;