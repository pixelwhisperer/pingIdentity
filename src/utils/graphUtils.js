/**
 * Check if adding a new connection would create a circular dependency
 *
 * Example: If we have A → B → C, and try to add C → A, that would create a cycle
 *
 * How it works:
 * 1. Build a map of all connections
 * 2. Add the new connection we want to test
 * 3. Try to walk from target back to source
 * 4. If we can reach source from target, we have a cycle!
 */
export const wouldCreateCycle = (edges, sourceId, targetId) => {
  // Can't connect a skill to itself
  if (sourceId === targetId) {
    return true;
  }

  // Build a map: "which skills does each skill point to?"
  // Example: { 'A': ['B', 'C'], 'B': ['D'] } means A→B, A→C, B→D
  const graph = buildConnectionMap(edges);

  // Add the new connection we're testing
  addConnection(graph, sourceId, targetId);

  // Check if we can walk from target back to source
  return canReach(graph, targetId, sourceId);
};

/**
 * Helper: Build a map of connections from edges
 */
function buildConnectionMap(edges) {
  const map = {};

  for (const edge of edges) {
    if (!map[edge.source]) {
      map[edge.source] = [];
    }
    map[edge.source].push(edge.target);
  }

  return map;
}

/**
 * Helper: Add a connection to the map
 */
function addConnection(graph, from, to) {
  if (!graph[from]) {
    graph[from] = [];
  }
  graph[from].push(to);
}

/**
 * Helper: Check if we can reach 'target' starting from 'start'
 * Uses simple recursive approach
 */
function canReach(graph, start, target, visited = new Set()) {
  // Found it!
  if (start === target) {
    return true;
  }

  // Already checked this one? Skip it
  if (visited.has(start)) {
    return false;
  }

  // Mark as visited
  visited.add(start);

  // Check all skills this one connects to
  const connections = graph[start] || [];
  for (const next of connections) {
    if (canReach(graph, next, target, visited)) {
      return true;
    }
  }

  return false; // Can't reach target from start
}

/**
 * Get all skills that must be completed before this one
 *
 * Example: If we have A → C and B → C, then C's prerequisites are [A, B]
 */
export const getPrerequisites = (edges, nodeId) => {
  const prerequisites = [];

  // Look through all connections
  for (const edge of edges) {
    // If this connection points TO our skill, it's a prerequisite
    if (edge.target === nodeId) {
      prerequisites.push(edge.source);
    }
  }

  return prerequisites;
};

/**
 * Check if a skill can be unlocked
 *
 * Rules:
 * - If skill has no prerequisites → can unlock
 * - If skill has prerequisites → ALL must be unlocked first
 */
export const arePrerequisitesMet = (edges, nodes, nodeId) => {
  // Step 1: Find what skills are required
  const requiredSkills = getPrerequisites(edges, nodeId);

  // Step 2: No requirements? Good to go!
  if (requiredSkills.length === 0) {
    return true;
  }

  // Step 3: Check each required skill
  for (const requiredId of requiredSkills) {
    const requiredSkill = nodes.find((node) => node.id === requiredId);

    // Required skill doesn't exist or isn't unlocked? Can't proceed
    if (!requiredSkill || !requiredSkill.data.unlocked) {
      return false;
    }
  }

  // All prerequisites are unlocked!
  return true;
};

/**
 * Search for skills by name or description
 * Returns the IDs of matching skills
 */
export const searchNodes = (nodes, searchQuery) => {
  // Empty search = no results
  if (!searchQuery.trim()) {
    return [];
  }

  const query = searchQuery.toLowerCase();
  const matches = [];

  // Check each skill
  for (const node of nodes) {
    const name = node.data.label.toLowerCase();
    const description = (node.data.description || '').toLowerCase();

    // Does the name or description contain our search term?
    if (name.includes(query) || description.includes(query)) {
      matches.push(node.id);
    }
  }

  return matches;
};

/**
 * Get a skill and all its prerequisites (the entire dependency chain)
 *
 * Example: If we have A → B → C, and we call this on C,
 * we get back {C, B, A} (the entire path)
 *
 * This is useful for highlighting - when you search for C,
 * we also want to highlight A and B to show the full path
 */
export const getNodePath = (edges, nodeId, visited = new Set()) => {
  // Already added this skill? Don't add it again
  if (visited.has(nodeId)) {
    return visited;
  }

  // Add this skill to the path
  visited.add(nodeId);

  // Find all skills that must come before this one
  const prerequisites = getPrerequisites(edges, nodeId);

  // Add each prerequisite and ITS prerequisites (recursive)
  for (const prereqId of prerequisites) {
    getNodePath(edges, prereqId, visited);
  }

  return visited;
};
