import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../store';


interface IProps {
    value: boolean;
}

const initialState: IProps = {
    value: false
}
const context = createSlice({
    name: "menu",
    initialState,
    reducers: {
        setShowContextMenu: (state, action: PayloadAction<boolean>) => {
            state.value = action.payload;
        }
    }
})

export const { setShowContextMenu } = context.actions;
export const contextMenu = ({menu}: RootState) => menu;

export default context.reducer;