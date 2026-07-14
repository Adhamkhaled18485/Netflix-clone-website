import axios from "axios";
import toast from "react-hot-toast";
import { create } from "zustand";

export const useAuthStore = create((set) => ({
    user: null,
    isSigningUp: false,
    isCheckingAuth: true,
    isLoggingOut: false,
    isLoggingIn: false,
    
    signup: async (credentials) => {
        set({ isSigningUp: true });
        try {
            const response = await axios.post("/api/v1/auth/signup", credentials);
            set({ user: response.data.user, isSigningUp: false });
            toast.success("Account created successfully");
        } catch (error) {
            // FIX: Added optional chaining (?.) to prevent app crashes if server is offline
            toast.error(error.response?.data?.message || "Signup failed");
            set({ isSigningUp: false, user: null });
        }
    },
    
    login: async (credentials) => {
        set({ isLoggingIn: true });
        try {
            const response = await axios.post("/api/v1/auth/login", credentials);
            set({ user: response.data.user, isLoggingIn: false });
            toast.success("Logged in successfully"); // Added a success toast here for good UX
        } catch (error) {
            set({ isLoggingIn: false, user: null });
            // FIX: Added optional chaining (?.)
            toast.error(error.response?.data?.message || "Login failed");
        }
    },
    
    logout: async () => {
        set({ isLoggingOut: true });
        try {
            await axios.post("/api/v1/auth/logout");
            set({ user: null, isLoggingOut: false });
            toast.success("Logged out successfully");
        } catch (error) {
            set({ isLoggingOut: false });
            // FIX: Added optional chaining (?.)
            toast.error(error.response?.data?.message || "Logout failed");
        }
    },
    
    authCheck: async () => {
        set({ isCheckingAuth: true });
        try {
            const response = await axios.get("/api/v1/auth/authCheck");
            set({ user: response.data.user, isCheckingAuth: false });
        } catch (error) {
            set({ isCheckingAuth: false, user: null });
            // FIX: Actually use the error variable here!
            console.log("Silent auth check failure:", error.message); 
        }
    },
}));