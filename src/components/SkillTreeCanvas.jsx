import { useCallback, useMemo } from 'react';
import { ReactFlow, Background, Controls, MiniMap, Panel } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import SkillNode from './SkillNode';
import SearchBar from './SearchBar';
import Toolbar from './Toolbar';
import './SkillTreeCanvas.css';

/**
 * The main canvas where the skill tree is displayed
 * This component handles the visual graph and user interactions
 */
const SkillTreeCanvas = ({
  nodes,              // All skills in the tree
  edges,              // All connections between skills
  onNodesChange,      // Called when nodes are moved/updated
  onEdgesChange,      // Called when edges are updated
  onConnect,          // Called when user creates a new connection
  onNodeClick,        // Called when user clicks a skill
  searchQuery,        // Current search text
  onSearch,           // Called when search changes
  highlightedNodes,   // Set of node IDs to highlight
  onClear,            // Called when user wants to clear the tree
}) => {
  // Tell React Flow to use our custom SkillNode component
  const nodeTypes = useMemo(() => ({ skillNode: SkillNode }), []);

  // When user clicks a skill, try to unlock it
  const handleNodeClick = useCallback(
    (event, node) => {
      onNodeClick(node.id);
    },
    [onNodeClick]
  );

  // Apply visual effects to skills based on search results
  const styledNodes = useMemo(() => {
    const hasSearchResults = highlightedNodes.size > 0;

    return nodes.map((node) => {
      const isHighlighted = highlightedNodes.has(node.id);

      return {
        ...node,
        style: {
          ...node.style,
          // Dim non-matching skills when searching
          opacity: hasSearchResults ? (isHighlighted ? 1 : 0.3) : 1,
        },
      };
    });
  }, [nodes, highlightedNodes]);

  // Apply visual effects to connections based on search results
  const styledEdges = useMemo(() => {
    const hasSearchResults = highlightedNodes.size > 0;

    return edges.map((edge) => {
      // An edge is highlighted if both connected skills are highlighted
      const isHighlighted =
        highlightedNodes.has(edge.source) &&
        highlightedNodes.has(edge.target);

      return {
        ...edge,
        style: {
          ...edge.style,
          // Dim non-matching connections when searching
          opacity: hasSearchResults ? (isHighlighted ? 1 : 0.2) : 1,
        },
        // Animate highlighted connections
        animated: hasSearchResults && isHighlighted,
      };
    });
  }, [edges, highlightedNodes]);

  return (
    <div className="skill-tree-canvas">
      <ReactFlow
        nodes={styledNodes}
        edges={styledEdges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={handleNodeClick}
        nodeTypes={nodeTypes}
        fitView
        attributionPosition="bottom-left"
      >
        <Background />
        <Controls />
        <MiniMap
          nodeColor={(node) => {
            return node.data.unlocked ? '#4caf50' : '#999';
          }}
          maskColor="rgba(0, 0, 0, 0.1)"
        />

        <Panel position="top-left" className="control-panel">
          <SearchBar value={searchQuery} onChange={onSearch} />
          <Toolbar
            onClear={onClear}
            nodeCount={nodes.length}
            edgeCount={edges.length}
          />
        </Panel>
      </ReactFlow>
    </div>
  );
};

export default SkillTreeCanvas;
