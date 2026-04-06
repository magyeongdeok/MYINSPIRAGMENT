// store/fragmentStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Fragment } from '../types/fragment';

interface FragmentState {
  fragments: Fragment[];
  addFragment: (fragment: Fragment) => void;
  //수정, 삭제 기능 추가
  updateFragment: (id: string, updatedData: Partial<Fragment>) => void;
  deleteFragment: (id: string) => void;
}

export const useFragmentStore = create<FragmentState>()(
  persist(
    (set) => ({
      fragments: [],
      
      addFragment: (newFragment) => set((state) => ({
        fragments: [newFragment, ...state.fragments]
      })),
      
      // 특정 id를 찾아서 기존 내용 놔두고 새로운 내용만 덮어씌움
      updateFragment: (id, updatedData) => set((state) => ({
        fragments: state.fragments.map(f => f.id === id ? { ...f, ...updatedData } : f)
      })),
      
      //특정 id만 빼고(filter) 나머지 조각들로 배열을 새로 만듦 (삭제 효과)
      deleteFragment: (id) => set((state) => ({
        fragments: state.fragments.filter(f => f.id !== id)
      })),
    }),
    {
      name: 'my-fragments-storage',
    }
  )
);