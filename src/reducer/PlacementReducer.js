export const initialPlacementState = {
  analytics: null,
  items: [],
  pagination: { page: 1, limit: 10, total: 0, pages: 0 },
  loading: false,
  error: null,
  syncResult: null,
  students: [],
  companies: [],
  drives: [],
  applications: [],
  rounds: [],
  filters: {},
  reports: { placements: null, departments: [], companies: [] }
};

export const PlacementReducer = (state, action) => {
  switch (action.type) {
    case 'PLACEMENT_LOADING':
      return { ...state, loading: true, error: null };
    case 'PLACEMENT_ERROR':
      return { ...state, loading: false, error: action.payload };
    case 'SET_ANALYTICS':
      return { ...state, loading: false, analytics: action.payload };
    case 'SET_RESOURCE': {
      const payload = action.payload || {};
      const isNested = 'resource' in payload && 'data' in payload;
      const resource = isNested ? payload.resource : 'items';
      const data = isNested ? payload.data : payload;
      const params = isNested ? payload.params : {};
      return {
        ...state,
        loading: false,
        items: data.items || [],
        pagination: data.pagination || { page: 1, limit: 10, total: 0, pages: 0 },
        [resource]: data.items || [],
        filters: { ...state.filters, [resource]: params }
      };
    }
    case 'SET_REPORTS':
      return {
        ...state,
        loading: false,
        reports: { ...state.reports, ...action.payload }
      };
    case 'SET_SYNC_RESULT':
      return { ...state, loading: false, syncResult: action.payload };
    default:
      return state;
  }
};
