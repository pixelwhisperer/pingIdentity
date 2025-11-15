import './Toast.css';

/**
 * Toast notification component for displaying messages
 */
const Toast = ({ message, type = 'error', onClose }) => {
  if (!message) return null;

  return (
    <div className={`toast toast-${type}`}>
      <span className="toast-message">{message}</span>
      <button className="toast-close" onClick={onClose}>
        ✕
      </button>
    </div>
  );
};

export default Toast;
