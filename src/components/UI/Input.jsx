import React from 'react';

const Input = ({ 
  className = '', 
  error = false,
  ...props 
}) => {
  const baseClasses = 'w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors';
  
  const stateClasses = error
    ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
    : 'border-gray-300 dark:border-gray-600 focus:ring-primary-500 focus:border-primary-500 dark:bg-dark-200 dark:text-white';
  
  const classes = `${baseClasses} ${stateClasses} ${className}`;
  
  return (
    <input className={classes} {...props} />
  );
};

export default Input;