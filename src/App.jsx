import { useState } from 'react';
import SkillTreeCanvas from './components/SkillTreeCanvas';
import AddSkillForm from './components/AddSkillForm';
import Toast from './components/Toast';
import { useSkillTree } from './hooks/useSkillTree';
import './App.css';

/**
 * Main App Component
 *
 * This is the root component that brings everything together:
 * - Left sidebar: Form to add new skills + instructions
 * - Main area: Interactive skill tree canvas
 * - Toast notifications: Error messages (like cycle detection)
 */
function App() {
  // Get all skill tree state and functions from our custom hook
  const {
    nodes,              // All skills in the tree
    edges,              // All connections between skills
    onNodesChange,      // Handle when skills are moved/updated
    onEdgesChange,      // Handle when connections change
    onConnect,          // Handle creating new connections
    addNode,            // Function to add a new skill
    toggleNodeUnlock,   // Function to lock/unlock a skill
    searchQuery,        // Current search text
    handleSearch,       // Function to update search
    highlightedNodes,   // Which skills to highlight
    cycleError,         // Error message if user tries to create a cycle
    clearTree,          // Function to delete everything
  } = useSkillTree();

  // Track whether the sidebar is visible
  const [showForm, setShowForm] = useState(true);

  return (
    <div className="app">
      {/* Header with title */}
      <header className="app-header">
        <h1>🎯 Interactive Skill Tree Builder</h1>
        <p className="subtitle">
          Create your learning path • Connect prerequisites • Track progress
        </p>
      </header>

      <div className="app-container">
        {/* Left sidebar with form and instructions */}
        <aside className={`sidebar ${showForm ? 'open' : 'closed'}`}>
          {/* Toggle button to show/hide sidebar */}
          <button
            className="toggle-sidebar"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? '◀' : '▶'}
          </button>

          {showForm && (
            <>
              {/* Form to add new skills */}
              <AddSkillForm onAddSkill={addNode} />

              {/* Instructions for users */}
              <div className="instructions">
                <h4>How to use:</h4>
                <ul>
                  <li>Add skills using the form above</li>
                  <li>Drag nodes to arrange them</li>
                  <li>
                    Connect nodes by dragging from bottom handle to top handle
                  </li>
                  <li>Click a node to unlock it (if prerequisites are met)</li>
                  <li>Use search to filter and highlight skills</li>
                </ul>
              </div>
            </>
          )}
        </aside>

        {/* Main canvas area */}
        <main className="main-content">
          <SkillTreeCanvas
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={toggleNodeUnlock}
            searchQuery={searchQuery}
            onSearch={handleSearch}
            highlightedNodes={highlightedNodes}
            onClear={clearTree}
          />
        </main>
      </div>

      {/* Error notification (shows when user tries to create a cycle) */}
      <Toast message={cycleError} type="error" onClose={() => {}} />
    </div>
  );
}

export default App;
