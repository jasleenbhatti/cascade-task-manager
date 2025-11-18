
import React from 'react';

interface ToastProps {
  message: string;
  type: 'success' | 'error';
}

export default function Toast({ message, type }: ToastProps) {
  const baseClasses = "fixed bottom-5 right-5 px-6 py-3 rounded-lg shadow-lg text-white font-semibold transform transition-all duration-300 animate-fade-in-up";
  const typeClasses = {
    success: 'bg-green-500',
    error: 'bg-red-500',
  };

  return (
    <div className={`${baseClasses} ${typeClasses[type]}`}>
      {message}
    </div>
  );
}
