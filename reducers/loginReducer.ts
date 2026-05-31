export interface LoginState {
  email: string;
  password: string;
  errors: { email?: string; password?: string };
  isLoading: boolean;
}

export const initialLoginState: LoginState = {
  email: '',
  password: '',
  errors: {},
  isLoading: false,
};

export type LoginAction =
  | { type: 'SET_FIELD'; field: 'email' | 'password'; value: string }
  | { type: 'CLEAR_ERROR'; field: 'email' | 'password' }
  | { type: 'SET_ERRORS'; errors: { email?: string; password?: string } }
  | { type: 'SUBMIT_START' }
  | { type: 'SUBMIT_END' };

/**
 * Reducer for the Login screen.
 * Replaces: 4 useState calls (email, password, errors, isLoading) and scattered setters.
 * Centralizes: Form updates, validation error clearing, error setting, and loading state transitions.
 */
export function loginReducer(
  state: LoginState,
  action: LoginAction
): LoginState {
  switch (action.type) {
    case 'SET_FIELD':
      return {
        ...state,
        [action.field]: action.value,
      };
    case 'CLEAR_ERROR': {
      if (!state.errors[action.field]) return state;
      const newErrors = { ...state.errors };
      delete newErrors[action.field];
      return {
        ...state,
        errors: newErrors,
      };
    }
    case 'SET_ERRORS':
      return {
        ...state,
        errors: action.errors,
      };
    case 'SUBMIT_START':
      return {
        ...state,
        isLoading: true,
      };
    case 'SUBMIT_END':
      return {
        ...state,
        isLoading: false,
      };
    default:
      return state;
  }
}
