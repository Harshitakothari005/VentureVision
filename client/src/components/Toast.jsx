// src/components/Toast.jsx
// Simple toast notification system using React state

import React, { useEffect } from 'react';
import './Toast.css';

/**
 * Toast component — shows a dismissible notification.
 * @param {string} message - Text to display
 * @param {string} type - 'success' | 'error' | 'info' | 'warning'
 * @param {function} onClose - Called when toast should be removed
 * @param {number} duration - Auto-dismiss in ms (default 3500)
 */
const Toast = ({ message, type = 'info', onClose, duration = 3500 }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [onClose, duration]);

  const icons = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ',
  };

  return (
    <div className={`toast toast-${type}`}>
      <span className="toast-icon">{icons[type]}</span>
      <span className="toast-message">{message}</span>
      <button className="toast-close" onClick={onClose}>✕</button>
    </div>
  );
};

/**
 * ToastContainer — renders all active toasts in the top-right corner.
 * Usage: manage an array of toast objects in parent state.
 */
export const ToastContainer = ({ toasts, removeToast }) => {
  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={() => removeToast(toast.id)}
        />
      ))}
    </div>
  );
};

/**
 * Custom hook to manage toasts easily.
 * Usage:
 *   const { toasts, addToast, removeToast } = useToast();
 *   addToast('Saved!', 'success');
 */
export const useToast = () => {
  const [toasts, setToasts] = React.useState([]);

  const addToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return { toasts, addToast, removeToast };
};

export default Toast;
