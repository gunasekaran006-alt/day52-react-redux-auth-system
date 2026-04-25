import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  users: [], // this array project as a temp database
  user: null,
};

const authSlice = createSlice({
  // 1- name, 2- state data, 3- reducers functions
  name: 'auth',
  initialState,
  reducers: {
    // register function
    register: (state, action) => {
      state.users.push(action.payload);
    },
    // login function
    login: (state, action) => {
      const user = state.users.find(
        (data) =>
          data.email === action.payload.email &&
          data.password === action.payload.password
      );

      if (user) {
        state.user = user;
      }
    },
    // logout function
    logout: (state) => {
      state.user = null;
    },
  },
});

export const { register, login, logout } = authSlice.actions;

export default authSlice.reducer;
