import { describe, it, expect, beforeEach } from 'vitest';
import {
  saveToLocalStorage,
  loadFromLocalStorage,
  clearLocalStorage,
} from '../utils/storage';

describe('storage', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
  });

  describe('saveToLocalStorage', () => {
    it('should save data to localStorage', () => {
      const data = {
        nodes: [{ id: '1', data: { label: 'Test' } }],
        edges: [{ source: '1', target: '2' }],
      };

      saveToLocalStorage(data);

      const saved = localStorage.getItem('skill-tree-data');
      expect(saved).toBeTruthy();
      expect(JSON.parse(saved)).toEqual(data);
    });
  });

  describe('loadFromLocalStorage', () => {
    it('should load data from localStorage', () => {
      const data = {
        nodes: [{ id: '1', data: { label: 'Test' } }],
        edges: [{ source: '1', target: '2' }],
      };

      localStorage.setItem('skill-tree-data', JSON.stringify(data));

      const loaded = loadFromLocalStorage();
      expect(loaded).toEqual(data);
    });

    it('should return null when no data exists', () => {
      const loaded = loadFromLocalStorage();
      expect(loaded).toBeNull();
    });

    it('should return null for invalid JSON', () => {
      localStorage.setItem('skill-tree-data', 'invalid json');
      const loaded = loadFromLocalStorage();
      expect(loaded).toBeNull();
    });
  });

  describe('clearLocalStorage', () => {
    it('should clear data from localStorage', () => {
      const data = {
        nodes: [{ id: '1', data: { label: 'Test' } }],
        edges: [],
      };

      localStorage.setItem('skill-tree-data', JSON.stringify(data));
      expect(localStorage.getItem('skill-tree-data')).toBeTruthy();

      clearLocalStorage();
      expect(localStorage.getItem('skill-tree-data')).toBeNull();
    });
  });
});
