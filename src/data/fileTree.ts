import { v4 as uuid } from "uuid";
import type { IFile } from "../interfaces";

export const fileTree: IFile = {
    name: "VS Code Clone",
    id: uuid(),
    isFolder: true,
    children: [
        {
            name: "node_modules",
            id: uuid(),
            isFolder: true,
            children: [
                {
                    name: ".vite", isFolder: true, id: uuid(),
                    children: [{ name: "react.tsx", isFolder: false, id: uuid(), content: `React Component` },
                    { name: "File.tsx", isFolder: false, id: uuid(), content: `File Component` }
                    ]
                },
            ]
        },
        {
            name: "puplic",
            id: uuid(),
            isFolder: true,
            children: [{ name: "index.html", isFolder: false, id: uuid(), content: `index file` }]
        },
        {
            name: "src",
            id: uuid(),
            isFolder: true,
            children: [{
                name: "components", isFolder: true, id: uuid(), children: [
                    { name: "Button.jsx", isFolder: false, id: uuid(), content: `Button Component` },
                    { name: "Button.tsx", isFolder: false, id: uuid(), content: `Button Component` }
                ]
            }]
        },
        {
            id: uuid(),
            name: "index.html",
            isFolder: false,
            content: "Index File"
        },
        {
            id: uuid(),
            name: "index.html",
            isFolder: false,
            content: `    
            dispatch(
                setClickedFileContentAction({ fileName: name, fileContent: content,activeTab: id })
                );`
        }
    ]
}
