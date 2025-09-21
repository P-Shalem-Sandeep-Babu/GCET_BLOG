import { useState } from 'react';
import api from '../utils/api.js';

export const useAI = () => {
  const [grammar, setGrammar] = useState({ result: null, loading: false, error: null });
  const [plagiarism, setPlagiarism] = useState({ result: null, loading: false, error: null });
  const [tags, setTags] = useState({ result: null, loading: false, error: null });

  const checkGrammar = async (text) => {
    setGrammar({ result: null, loading: true, error: null });
    try {
      const response = await api.post('/ai/grammar', { text });
      setGrammar({ result: response.data, loading: false, error: null });
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to check grammar';
      setGrammar({ result: null, loading: false, error: errorMessage });
      return { error: errorMessage };
    }
  };

  const checkPlagiarism = async (text) => {
    setPlagiarism({ result: null, loading: true, error: null });
    try {
      const response = await api.post('/ai/plagiarism', { text });
      setPlagiarism({ result: response.data, loading: false, error: null });
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to check plagiarism';
      setPlagiarism({ result: null, loading: false, error: errorMessage });
      return { error: errorMessage };
    }
  };

  const generateTags = async (text) => {
    setTags({ result: null, loading: true, error: null });
    try {
      const response = await api.post('/ai/tags', { text });
      setTags({ result: response.data, loading: false, error: null });
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to generate tags';
      setTags({ result: null, loading: false, error: errorMessage });
      return { error: errorMessage };
    }
  };

  return {
    grammar,
    plagiarism,
    tags,
    checkGrammar,
    checkPlagiarism,
    generateTags,
  };
};