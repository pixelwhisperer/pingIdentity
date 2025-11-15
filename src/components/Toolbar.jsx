import './Toolbar.css';

/**
 * Toolbar component with action buttons
 */
const Toolbar = ({ onClear, nodeCount, edgeCount }) => {
  const handleClear = () => {
    if (
      window.confirm('Are you sure you want to clear the entire skill tree?')
    ) {
      onClear();
    }
  };

  return (
    <div className="toolbar">
      <div className="toolbar-stats">
        <span className="stat">
          <strong>{nodeCount}</strong> Skills
        </span>
        <span className="stat">
          <strong>{edgeCount}</strong> Connections
        </span>
      </div>

      <button onClick={handleClear} className="btn-danger">
        Clear All
      </button>
    </div>
  );
};

export default Toolbar;
