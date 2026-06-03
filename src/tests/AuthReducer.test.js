import { describe, expect, it } from 'vitest';
import { AuthReducer } from '../reducer/AuthReducer.js';

describe('AuthReducer', () => {
  it('stores a token on login success', () => {
    const state = AuthReducer(
      { token: null, user: null, isAuthenticated: false, loading: true, error: null },
      { type: 'LOGIN_SUCCESS', payload: { token: 'abc', user: { role: 'admin' } } }
    );
    expect(state.token).toBe('abc');
    expect(state.user.role).toBe('admin');
    expect(state.isAuthenticated).toBe(true);
  });

  it('clears auth on logout', () => {
    const state = AuthReducer({ token: 'abc', user: { role: 'admin' }, isAuthenticated: true, loading: false, error: null }, { type: 'LOGOUT' });
    expect(state.isAuthenticated).toBe(false);
    expect(state.token).toBe(null);
    expect(state.user).toBe(null);
  });
});
