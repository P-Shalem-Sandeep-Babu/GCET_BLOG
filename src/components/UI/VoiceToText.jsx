import React from 'react';
import { FaMicrophone, FaStop, FaTrash } from 'react-icons/fa';
import { useVoiceToText } from '../../hooks/useVoiceToText.jsx';

const VoiceToText = ({ onTranscriptChange }) => {
  const { isListening, transcript, startListening, stopListening, resetTranscript } = useVoiceToText();

  React.useEffect(() => {
    if (onTranscriptChange) {
      onTranscriptChange(transcript);
    }
  }, [transcript, onTranscriptChange]);

  return (
    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-medium">Voice to Text</h3>
        <div className="flex space-x-2">
          <button
            onClick={isListening ? stopListening : startListening}
            className={`btn ${isListening ? 'bg-red-600 hover:bg-red-700' : 'bg-primary-600 hover:bg-primary-700'} text-white`}
          >
            {isListening ? <FaStop className="mr-1" /> : <FaMicrophone className="mr-1" />}
            {isListening ? 'Stop' : 'Start'}
          </button>
          <button
            onClick={resetTranscript}
            className="btn btn-secondary"
          >
            <FaTrash className="mr-1" /> Clear
          </button>
        </div>
      </div>
      
      {isListening && (
        <div className="flex items-center text-sm text-gray-600 dark:text-gray-400 mb-2">
          <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse mr-2"></div>
          Listening...
        </div>
      )}
      
      <div className="bg-white dark:bg-gray-700 p-3 rounded min-h-[80px] max-h-40 overflow-y-auto">
        {transcript || (
          <p className="text-gray-500 dark:text-gray-400">
            Click "Start" and begin speaking...
          </p>
        )}
      </div>
    </div>
  );
};

export default VoiceToText;