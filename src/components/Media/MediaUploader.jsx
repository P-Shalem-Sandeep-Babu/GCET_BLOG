import React, { useState, useRef } from 'react';
import { FaCloudUploadAlt, FaTimes, FaImage, FaFile, FaMusic, FaVideo } from 'react-icons/fa';
import api from '../../utils/api.js';

const MediaUploader = ({ onImageSelect, multiple = false }) => {
  const [dragActive, setDragActive] = useState(false);
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const inputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = (fileList) => {
    const newFiles = Array.from(fileList);
    setFiles(prev => [...prev, ...newFiles]);
  };

  const removeFile = (index) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const uploadFiles = async () => {
    if (files.length === 0) return;
    
    setUploading(true);
    setProgress(0);
    
    const formData = new FormData();
    files.forEach(file => {
      formData.append('media', file);
    });
    
    try {
      const response = await api.post('/media/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          setProgress(percentCompleted);
        }
      });
      
      setUploadedFiles(response.data.files);
      setFiles([]);
      
      if (onImageSelect && !multiple && response.data.files.length > 0) {
        onImageSelect(response.data.files[0].url);
      }
    } catch (error) {
      console.error('Error uploading files:', error);
      alert('Failed to upload files');
    } finally {
      setUploading(false);
      setProgress(0);
    }
  };

  const getFileIcon = (type) => {
    if (type.startsWith('image/')) return <FaImage className="text-blue-500" />;
    if (type.startsWith('video/')) return <FaVideo className="text-red-500" />;
    if (type.startsWith('audio/')) return <FaMusic className="text-green-500" />;
    return <FaFile className="text-gray-500" />;
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="space-y-4">
      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
          dragActive
            ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
            : 'border-gray-300 dark:border-gray-600 hover:border-primary-400'
        }`}
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={() => inputRef.current.click()}
      >
        <input
          type="file"
          ref={inputRef}
          onChange={handleChange}
          className="hidden"
          multiple={multiple}
          accept="image/*,video/*,audio/*,.pdf,.doc,.docx,.ppt,.pptx"
        />
        
        <FaCloudUploadAlt className="mx-auto text-4xl text-gray-400 mb-4" />
        <p className="text-lg font-medium mb-2">
          {dragActive ? 'Drop files here' : 'Drag & drop files here'}
        </p>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          or click to browse files
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Supports: Images, Videos, Audio, PDF, DOC, PPT (Max 10MB)
        </p>
      </div>
      
      {files.length > 0 && (
        <div className="bg-white dark:bg-dark-100 rounded-lg shadow-md p-4">
          <h3 className="font-medium mb-3">Files to Upload</h3>
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {files.map((file, index) => (
              <div key={index} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded">
                <div className="flex items-center">
                  <div className="mr-3 text-lg">
                    {getFileIcon(file.type)}
                  </div>
                  <div>
                    <p className="font-medium truncate max-w-xs">{file.name}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {formatFileSize(file.size)}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => removeFile(index)}
                  className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
                >
                  <FaTimes />
                </button>
              </div>
            ))}
          </div>
          
          <div className="mt-4 flex justify-between items-center">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {files.length} file(s) selected
            </span>
            <button
              onClick={uploadFiles}
              disabled={uploading}
              className="btn btn-primary"
            >
              {uploading ? 'Uploading...' : 'Upload'}
            </button>
          </div>
          
          {uploading && (
            <div className="mt-3">
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 text-center">
                {progress}% uploaded
              </p>
            </div>
          )}
        </div>
      )}
      
      {uploadedFiles.length > 0 && (
        <div className="bg-white dark:bg-dark-100 rounded-lg shadow-md p-4">
          <h3 className="font-medium mb-3">Uploaded Files</h3>
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {uploadedFiles.map((file, index) => (
              <div key={index} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded">
                <div className="flex items-center">
                  <div className="mr-3 text-lg">
                    {getFileIcon(file.type)}
                  </div>
                  <div>
                    <p className="font-medium truncate max-w-xs">{file.name}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {formatFileSize(file.size)}
                    </p>
                  </div>
                </div>
                <a
                  href={file.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline text-sm"
                >
                  View
                </a>
              </div>
            ))}
          </div>
          
          {onImageSelect && (
            <div className="mt-4 flex justify-end">
              <button
                onClick={() => {
                  if (multiple) {
                    onImageSelect(uploadedFiles.map(file => file.url));
                  } else if (uploadedFiles.length > 0) {
                    onImageSelect(uploadedFiles[0].url);
                  }
                }}
                className="btn btn-primary"
              >
                {multiple ? 'Use All Files' : 'Use This File'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MediaUploader;