import { useState, useCallback, useEffect } from 'react';
import { useNodesState, useEdgesState, addEdge } from '@xyflow/react';
import {
  wouldCreateCycle,
  arePrerequisitesMet,
  searchNodes,
  getNodePath,
} from '../utils/graphUtils';
import { saveToLocalStorage, loadFromLocalStorage } from '../utils/storage';

/**
 * Main hook for managing the skill tree
 * Handles all state and operations for nodes, edges, search, and persistence
 */
export const useSkillTree = () => {
  // React Flow hooks for managing nodes and edges
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightedNodes, setHighlightedNodes] = useState(new Set());

  // Error state for cycle detection
  const [cycleError, setCycleError] = useState(null);

  // Load saved skill tree when app starts
  useEffect(() => {
    const savedData = loadFromLocalStorage();
    if (savedData?.nodes && savedData?.edges) {
      setNodes(savedData.nodes);
      setEdges(savedData.edges);
    }
  }, [setNodes, setEdges]);

  // Auto-save skill tree whenever it changes
  useEffect(() => {
    if (nodes.length > 0 || edges.length > 0) {
      saveToLocalStorage({ nodes, edges });
    }
  }, [nodes, edges]);

  // Add a new skill to the tree
  const addNode = useCallback(
    (skillData) => {
      // Create a new node with a unique ID and random position
      const newNode = {
        id: `node-${Date.now()}`, // Unique ID based on timestamp
        type: 'skillNode', // Custom node type
        position: {
          x: Math.random() * 400, // Random X position
          y: Math.random() * 400  // Random Y position
        },
        data: {
          label: skillData.name,
          description: skillData.description || '',
          cost: skillData.cost || 0,
          level: skillData.level || 1,
          unlocked: false, // All skills start locked
        },
      };

      // Add the new node to the existing nodes
      setNodes((currentNodes) => [...currentNodes, newNode]);
    },
    [setNodes]
  );

  // Delete a skill and all its connections
  const deleteNode = useCallback(
    (nodeId) => {
      // Remove the node
      setNodes((currentNodes) =>
        currentNodes.filter((node) => node.id !== nodeId)
      );

      // Remove all edges connected to this node
      setEdges((currentEdges) =>
        currentEdges.filter(
          (edge) => edge.source !== nodeId && edge.target !== nodeId
        )
      );
    },
    [setNodes, setEdges]
  );

  // Toggle a skill's unlock status (locked ↔ unlocked)
  const toggleNodeUnlock = useCallback(
    (nodeId) => {
      setNodes((currentNodes) =>
        currentNodes.map((node) => {
          // Only update the clicked node
          if (node.id !== nodeId) {
            return node;
          }

          // Check if all prerequisite skills are unlocked
          const canUnlock = arePrerequisitesMet(edges, currentNodes, nodeId);

          // Don't allow unlocking if prerequisites aren't met
          if (!node.data.unlocked && !canUnlock) {
            return node; // Return unchanged
          }

          // Toggle the unlock status
          return {
            ...node,
            data: {
              ...node.data,
              unlocked: !node.data.unlocked,
            },
          };
        })
      );
    },
    [edges, setNodes]
  );

  // Create a connection between two skills (prerequisite relationship)
  const onConnect = useCallback(
    (connection) => {
      // Prevent circular dependencies (A → B → C → A)
      const wouldCauseCycle = wouldCreateCycle(
        edges,
        connection.source,
        connection.target
      );

      if (wouldCauseCycle) {
        // Show error message for 3 seconds
        setCycleError(
          'Cannot create this connection: it would create a circular dependency!'
        );
        setTimeout(() => setCycleError(null), 3000);
        return; // Don't create the connection
      }

      // Add the new connection
      setEdges((currentEdges) => addEdge(connection, currentEdges));
    },
    [edges, setEdges]
  );

  // Search for skills and highlight matching ones
  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
  }, []);

  // Update highlights whenever search query, nodes, or edges change
  useEffect(() => {
    // Clear highlights if search is empty
    if (!searchQuery.trim()) {
      setHighlightedNodes(new Set());
      return;
    }

    // Find skills that match the search query
    const matchingSkillIds = searchNodes(nodes, searchQuery);
    console.log('Search query:', searchQuery);
    console.log('Matching skill IDs:', matchingSkillIds);
    console.log('All nodes:', nodes.map(n => ({ id: n.id, label: n.data.label })));

    // Highlight matching skills AND their prerequisites
    const allHighlightedIds = new Set();

    // Add each matching skill and its entire prerequisite path
    matchingSkillIds.forEach((skillId) => {
      const prerequisitePath = getNodePath(edges, skillId);
      console.log(`Path for ${skillId}:`, Array.from(prerequisitePath));
      prerequisitePath.forEach((id) => allHighlightedIds.add(id));
    });

    console.log('Final highlighted IDs:', Array.from(allHighlightedIds));
    setHighlightedNodes(allHighlightedIds);
  }, [searchQuery, nodes, edges]);

  // Clear the entire skill tree
  const clearTree = useCallback(() => {
    setNodes([]);
    setEdges([]);
  }, [setNodes, setEdges]);

  return {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    deleteNode,
    toggleNodeUnlock,
    searchQuery,
    handleSearch,
    highlightedNodes,
    cycleError,
    clearTree,
  };
};
