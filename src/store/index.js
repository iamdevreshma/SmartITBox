import { configureStore, createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: { mobileMenuOpen: false, activeService: 'Google Sheet Automation' },
  reducers: {
    toggleMobileMenu: (state) => { state.mobileMenuOpen = !state.mobileMenuOpen; },
    closeMobileMenu: (state) => { state.mobileMenuOpen = false; },
    setActiveService: (state, action) => { state.activeService = action.payload; },
  },
});

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null, isLoggedIn: false, loading: false, error: null },
  reducers: {
    loginStart: (state) => { state.loading = true; state.error = null; },
    loginSuccess: (state, action) => { state.loading = false; state.isLoggedIn = true; state.user = action.payload; },
    loginFailure: (state, action) => { state.loading = false; state.error = action.payload; },
    logout: (state) => { state.user = null; state.isLoggedIn = false; },
    registerStart: (state) => { state.loading = true; state.error = null; },
    registerSuccess: (state, action) => { state.loading = false; state.isLoggedIn = true; state.user = action.payload; },
    registerFailure: (state, action) => { state.loading = false; state.error = action.payload; },
    clearError: (state) => { state.error = null; },
  },
});

const contactSlice = createSlice({
  name: 'contact',
  initialState: { submitted: false, loading: false, error: null },
  reducers: {
    submitStart: (state) => { state.loading = true; state.error = null; },
    submitSuccess: (state) => { state.loading = false; state.submitted = true; },
    submitFailure: (state, action) => { state.loading = false; state.error = action.payload; },
    resetContact: (state) => { state.submitted = false; state.error = null; },
  },
});

export const { toggleMobileMenu, closeMobileMenu, setActiveService } = uiSlice.actions;
export const { loginStart, loginSuccess, loginFailure, logout, registerStart, registerSuccess, registerFailure, clearError } = authSlice.actions;
export const { submitStart, submitSuccess, submitFailure, resetContact } = contactSlice.actions;

export const store = configureStore({
  reducer: {
    ui: uiSlice.reducer,
    auth: authSlice.reducer,
    contact: contactSlice.reducer,
  },
});
