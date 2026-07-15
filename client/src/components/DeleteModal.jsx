// src/components/DeleteModal.jsx
// Confirmation dialog before deleting an idea

import React from 'react';
import './DeleteModal.css';

const DeleteModal = ({ title, onConfirm, onCancel, loading }) => {
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        {/* Warning Icon */}
        <div className="modal-icon">⚠</div>

        <h3>Delete Analysis</h3>
        <p>
          Are you sure you want to delete{' '}
          <strong>"{title}"</strong>? This action cannot be undone.
        </p>

        <div className="modal-actions">
          <button
            className="btn btn-outline"
            onClick={onCancel}
            disabled={loading}
          >
            Cancel
          </button>
          <button
            className="btn btn-danger"
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? 'Deleting...' : 'Yes, Delete'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
