import { create } from 'zustand';
import { AuthenticationPayload, UserState } from '../types/user';

interface AuthState {
    user: UserState
    setUser: (payload: AuthenticationPayload) => void,
    count: number,
    setCount: (count: number) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: {
        isLogedIn: false, role: `GUEST`, token: ""
    },
    setUser: (payload: AuthenticationPayload) => set({
        user: { isLogedIn: true, role: 'CUSTOMER', token: "" }
    }),
    count: 0,
    setCount: (count) => set({ count: count })
}));

