import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { IFile } from '../../interfaces';
import type { RootState } from '../store';

interface IClickedFile {
    fileName: string;
    fileContent: string | undefined;
    activeTab: string | null;
}
interface IInitialState {
    openedFiles: IFile[];
    clickedFile: IClickedFile;
    tabIdToRemove: string | null;
}
const initialState: IInitialState = {
    openedFiles: [],
    clickedFile: {
        activeTab: null,
        fileName: "",
        fileContent: "",
    },
    tabIdToRemove: null
}
const fileSlice = createSlice({
    name: "tree",
    initialState,
    reducers: {
        setOpenedFilesAction: (state, action: PayloadAction<IFile[]>) => {
            state.openedFiles = action.payload
        },
        setClickedFileContentAction: (state, action: PayloadAction<IClickedFile>) => {
            state.clickedFile = action.payload;
        },
        setTabIdToRemoveAction: (state, action: PayloadAction<string | null>) => {
            state.tabIdToRemove = action.payload;
        },
    }
})

export const { setOpenedFilesAction, setClickedFileContentAction, setTabIdToRemoveAction } = fileSlice.actions;
export const fileSelector = (state: RootState) => state.tree;

export default fileSlice.reducer;