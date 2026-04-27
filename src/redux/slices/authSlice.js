import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    isAuthenticated: JSON.parse(localStorage.getItem('auth')) ?? false,
    user: JSON.parse(localStorage.getItem('user')) ?? null
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {

        loginSuccess: (state, action) => {

            console.log("Auth state....",state);
            console.log("Auth action....",action);
            
            state.isAuthenticated = true;
            state.user = action.payload;
            localStorage.setItem('user',JSON.stringify(state.user))
        },

        logout: (state) => {
            state.isAuthenticated = false;
            state.user = null;
            localStorage.removeItem('auth')
        }
    }
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;