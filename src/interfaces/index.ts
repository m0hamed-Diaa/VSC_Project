export interface IFile {
    name: string,
    id: string;
    isFolder: boolean,
    children?: IFile[],
    content?: string,
}