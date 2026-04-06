// store/authStore.ts
import { create } from 'zustand';

interface AuthState {
  isLoggedIn: boolean;
  login: () => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isLoggedIn: false, // 기본값: 비로그인 상태
  login: () => set({ isLoggedIn: true }),
  logout: () => set({ isLoggedIn: false }),
}));