import { ChevronDown, ChevronRight } from "lucide-react";
import type { IFile } from "../interfaces";
import { useState } from "react";
import RenderFileIcon from "./SVG/RenderFileIcon";
import FolderIcon from "./SVG/FileIcon";
import { useSelector } from "react-redux";
import {
  fileSelector,
  setClickedFileContentAction,
  setOpenedFilesAction,
} from "../app/features/fileTreeSlice";
import { useAppDispatch } from "../app/store";
import { doesFileObjectExist } from "../utils/functions";
interface IProps {
  fileTree: IFile;
}
const RecursiveComponent = ({ fileTree }: IProps) => {
  const { name, isFolder, children, id, content } = fileTree;
  const dispatch = useAppDispatch();
  const { openedFiles } = useSelector(fileSelector);
  const onFileClicked = () => {
    const exists = doesFileObjectExist(openedFiles, id);
    dispatch(
      setClickedFileContentAction({
        fileName: name,
        fileContent: content,
        activeTab: id,
      })
    );
    if (exists) return;
    dispatch(setOpenedFilesAction([...openedFiles, fileTree]));
  };
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const toggle = () => {
    setIsOpen((prev) => !prev);
  };
  return (
    <div className="ml-2 mt-2 cursor-pointer">
      <div className="flex items-center mb-2" onClick={toggle}>
        {isFolder ? (
          <div className="flex items-center">
            {isOpen ? <ChevronDown /> : <ChevronRight />} <FolderIcon />
            <span className="ml-2">{name}</span>
          </div>
        ) : (
          <div className="flex items-center" onClick={onFileClicked}>
            <RenderFileIcon fileName={name} />
            <span className="ml-2">{name}</span>
          </div>
        )}
      </div>
      {children &&
        isOpen &&
        children?.map((file, idx) => (
          <RecursiveComponent key={idx} fileTree={file} />
        ))}
    </div>
  );
};

export default RecursiveComponent;
