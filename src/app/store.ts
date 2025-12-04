import { configureStore } from '@reduxjs/toolkit'
import { useDispatch } from 'react-redux'
import fileTreeSlice from './features/fileTreeSlice'
import showContextMenu from './features/showContextMenu'

const store = configureStore({
  reducer: {
    tree: fileTreeSlice,
    menu: showContextMenu,
  },
})

export type AppDispatch = typeof store.dispatch
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export type RootState = ReturnType<typeof store.getState>

export default store


// How Redux Work => Types | Actions | Reducers
