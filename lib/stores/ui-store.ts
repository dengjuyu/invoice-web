'use client'

import { create } from 'zustand'

type UIState = {
  isLoading: boolean
  setLoading: (isLoading: boolean) => void
}

// UI 전역 상태 스토어
export const useUIStore = create<UIState>((set) => ({
  isLoading: false,
  setLoading: (isLoading) => set({ isLoading }),
}))