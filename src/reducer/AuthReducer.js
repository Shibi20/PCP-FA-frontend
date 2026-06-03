const getStoredToken = () => {
  if (typeof window === 'undefined' || !window.localStorage) {
    return null;
  }
  return window.localStorage.getItem('authToken');
};

const getStoredUser = () => {
  if (typeof window === 'undefined' || !window.localStorage) {
    return null;
  }
  return JSON.parse(window.localStorage.getItem('authUser') || 'null');
};

const storedToken = getStoredToken();

export const initialAuthState = {
  token: storedToken,
  isAuthenticated: Boolean(storedToken),
  user: getStoredUser(),
  loading: false,
  error: null
};

export const AuthReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN_START':
      return { ...state, loading: true, error: null };
    case 'LOGIN_SUCCESS':
      return { ...state, loading: false, token: action.payload.token, user: action.payload.user, isAuthenticated: true };
    case 'LOGIN_FAILURE':
      return { ...state, loading: false, error: action.payload, isAuthenticated: false, token: null, user: null };
    case 'LOGOUT':
      return { ...initialAuthState, token: null, user: null, isAuthenticated: false };
    default:
      return state;
  }
};
