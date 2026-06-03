import { describe, expect, it } from 'vitest';
import { initialPlacementState, PlacementReducer } from '../reducer/PlacementReducer.js';

describe('PlacementReducer', () => {
  it('stores analytics', () => {
    const state = PlacementReducer(initialPlacementState, {
      type: 'SET_ANALYTICS',
      payload: { totalStudents: 3 }
    });
    expect(state.analytics.totalStudents).toBe(3);
    expect(state.loading).toBe(false);
  });

  it('stores paginated resource rows', () => {
    const state = PlacementReducer(initialPlacementState, {
      type: 'SET_RESOURCE',
      payload: { items: [{ _id: '1' }], pagination: { page: 1, limit: 10, total: 1, pages: 1 } }
    });
    expect(state.items).toHaveLength(1);
    expect(state.pagination.total).toBe(1);
  });
});
