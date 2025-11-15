import { describe, it, expect } from 'vitest';
import {
  wouldCreateCycle,
  getPrerequisites,
  arePrerequisitesMet,
  searchNodes,
  getNodePath,
} from '../utils/graphUtils';

describe('graphUtils', () => {
  describe('wouldCreateCycle', () => {
    it('should detect a simple cycle', () => {
      const edges = [
        { source: 'A', target: 'B' },
        { source: 'B', target: 'C' },
      ];

      // Adding C -> A would create a cycle: A -> B -> C -> A
      expect(wouldCreateCycle(edges, 'C', 'A')).toBe(true);
    });

    it('should not detect a cycle for valid connection', () => {
      const edges = [
        { source: 'A', target: 'B' },
        { source: 'B', target: 'C' },
      ];

      // Adding A -> C is valid (no cycle)
      expect(wouldCreateCycle(edges, 'A', 'C')).toBe(false);
    });

    it('should detect self-loop', () => {
      const edges = [];

      // Adding A -> A creates a self-loop
      expect(wouldCreateCycle(edges, 'A', 'A')).toBe(true);
    });

    it('should handle empty edges', () => {
      const edges = [];

      expect(wouldCreateCycle(edges, 'A', 'B')).toBe(false);
    });

    it('should detect complex cycle', () => {
      const edges = [
        { source: 'A', target: 'B' },
        { source: 'B', target: 'C' },
        { source: 'C', target: 'D' },
        { source: 'D', target: 'E' },
      ];

      // Adding E -> B would create a cycle
      expect(wouldCreateCycle(edges, 'E', 'B')).toBe(true);
    });
  });

  describe('getPrerequisites', () => {
    it('should return all prerequisites for a node', () => {
      const edges = [
        { source: 'A', target: 'C' },
        { source: 'B', target: 'C' },
        { source: 'C', target: 'D' },
      ];

      const prerequisites = getPrerequisites(edges, 'C');
      expect(prerequisites).toEqual(['A', 'B']);
    });

    it('should return empty array for node with no prerequisites', () => {
      const edges = [{ source: 'A', target: 'B' }];

      const prerequisites = getPrerequisites(edges, 'A');
      expect(prerequisites).toEqual([]);
    });
  });

  describe('arePrerequisitesMet', () => {
    it('should return true when all prerequisites are unlocked', () => {
      const edges = [
        { source: 'A', target: 'C' },
        { source: 'B', target: 'C' },
      ];

      const nodes = [
        { id: 'A', data: { unlocked: true } },
        { id: 'B', data: { unlocked: true } },
        { id: 'C', data: { unlocked: false } },
      ];

      expect(arePrerequisitesMet(edges, nodes, 'C')).toBe(true);
    });

    it('should return false when some prerequisites are locked', () => {
      const edges = [
        { source: 'A', target: 'C' },
        { source: 'B', target: 'C' },
      ];

      const nodes = [
        { id: 'A', data: { unlocked: true } },
        { id: 'B', data: { unlocked: false } },
        { id: 'C', data: { unlocked: false } },
      ];

      expect(arePrerequisitesMet(edges, nodes, 'C')).toBe(false);
    });

    it('should return true for node with no prerequisites', () => {
      const edges = [];
      const nodes = [{ id: 'A', data: { unlocked: false } }];

      expect(arePrerequisitesMet(edges, nodes, 'A')).toBe(true);
    });
  });

  describe('searchNodes', () => {
    const nodes = [
      {
        id: '1',
        data: {
          label: 'JavaScript Basics',
          description: 'Learn JS fundamentals',
        },
      },
      {
        id: '2',
        data: { label: 'React Hooks', description: 'Master React hooks' },
      },
      {
        id: '3',
        data: { label: 'Node.js', description: 'Backend with JavaScript' },
      },
    ];

    it('should find nodes by name', () => {
      const results = searchNodes(nodes, 'React');
      expect(results).toEqual(['2']);
    });

    it('should find nodes by description', () => {
      const results = searchNodes(nodes, 'fundamentals');
      expect(results).toEqual(['1']);
    });

    it('should be case insensitive', () => {
      const results = searchNodes(nodes, 'javascript');
      expect(results).toContain('1');
      expect(results).toContain('3');
    });

    it('should return empty array for empty query', () => {
      const results = searchNodes(nodes, '');
      expect(results).toEqual([]);
    });
  });

  describe('getNodePath', () => {
    it('should return all nodes in the path', () => {
      const edges = [
        { source: 'A', target: 'B' },
        { source: 'B', target: 'C' },
        { source: 'D', target: 'C' },
      ];

      const path = getNodePath(edges, 'C');
      expect(path.has('A')).toBe(true);
      expect(path.has('B')).toBe(true);
      expect(path.has('C')).toBe(true);
      expect(path.has('D')).toBe(true);
    });

    it('should handle node with no prerequisites', () => {
      const edges = [{ source: 'A', target: 'B' }];

      const path = getNodePath(edges, 'A');
      expect(path.has('A')).toBe(true);
      expect(path.size).toBe(1);
    });
  });
});
