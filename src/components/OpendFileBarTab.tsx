import { X } from "lucide-react";
import type { IFile } from "../interfaces";
import RenderFileIcon from "./SVG/RenderFileIcon";
import { useAppDispatch } from "../app/store";
import {
  fileSelector,
  setClickedFileContentAction,
  setOpenedFilesAction,
  setTabIdToRemoveAction,
} from "../app/features/fileTreeSlice";
import { useSelector } from "react-redux";
interface IProps {
  file: IFile;
}

const OpendFileBarTab = ({ file }: IProps) => {
  const dispatch = useAppDispatch();

  const { clickedFile, openedFiles } = useSelector(fileSelector);
  const onClick = () => {
    dispatch(setTabIdToRemoveAction(file.id));
    const { id, name, content } = file;
    dispatch(
      setClickedFileContentAction({
        fileName: name,
        fileContent: content,
        activeTab: id,
      })
    );
  };
  const closeFileTab = (selectedId: string) => {
    const filtered = openedFiles.filter((file) => file.id !== selectedId);
    const lastTab = filtered[filtered.length - 1];
    if (!lastTab) {
      dispatch(setOpenedFilesAction([]));
      dispatch(
        setClickedFileContentAction({
          activeTab: null,
          fileName: "",
          fileContent: "",
        })
      );
      return;
    }
    const { id, name, content } = lastTab;
    dispatch(setOpenedFilesAction(filtered));
    dispatch(
      setClickedFileContentAction({
        activeTab: id,
        fileName: name,
        fileContent: content,
      })
    );
  };
  return (
    <div
      className={`flex items-center gap-2 p-2 cursor-pointer hover:bg-[#64646474] duration-300 justify-center ${
        file.id === clickedFile.activeTab
          ? "border-t-[#cf6ccf] border-t-2 bg-[#64646474]"
          : "border-[#333] border"
      }`}
      onClick={onClick}
    >
      <RenderFileIcon fileName={file.name} />
      <span>{file.name}</span>
      <span
        className="hover:bg-[#646464] rounded-lg duration-300"
        onClick={(e) => {
          e.stopPropagation();
          closeFileTab(file.id);
        }}
      >
        <X />
      </span>
    </div>
  );
};

export default OpendFileBarTab;
