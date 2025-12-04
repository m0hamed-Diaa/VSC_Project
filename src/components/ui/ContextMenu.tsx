import { useSelector } from "react-redux";
import {
  fileSelector,
  setClickedFileContentAction,
  setOpenedFilesAction,
} from "../../app/features/fileTreeSlice";
import { useAppDispatch } from "../../app/store";
import { setShowContextMenu } from "../../app/features/showContextMenu";

interface IProps {
  positions: { x: number; y: number };
}

const ContextMenu = ({ positions: { x, y } }: IProps) => {
  const { tabIdToRemove, openedFiles } = useSelector(fileSelector);
  const dispatch = useAppDispatch();
  const closeAllTabs = () => {
    dispatch(setOpenedFilesAction([]));
    dispatch(
      setClickedFileContentAction({
        activeTab: null,
        fileName: "",
        fileContent: "",
      })
    );
    dispatch(setShowContextMenu(false));
  };
  const closeTab = () => {
    const filterd = openedFiles.filter((file) => file.id !== tabIdToRemove);
    const lastTab = filterd[filterd.length - 1];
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
    dispatch(setOpenedFilesAction(filterd));
    const { id, name, content } = lastTab;
    dispatch(
      setClickedFileContentAction({
        activeTab: id,
        fileName: name,
        fileContent: content,
      })
    );
  };

  return (
    <ul
      className="space-y-1 dark:bg-white bg-black dark:text-black text-white p-2 w-fit border border-blue-800 rounded-md"
      style={{ position: "absolute", left: x, top: y }}
    >
      <li
        className="p-1 rounded-md hover:bg-blue-300 duration-300 cursor-pointer"
        onClick={closeTab}
      >
        Close
      </li>
      <li
        className="p-1 rounded-md hover:bg-blue-300 duration-300 cursor-pointer"
        onClick={closeAllTabs}
      >
        Close All
      </li>
    </ul>
  );
};

export default ContextMenu;
