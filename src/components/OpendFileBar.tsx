import { useSelector } from "react-redux";
import { fileSelector } from "../app/features/fileTreeSlice";
import OpendFileBarTab from "./OpendFileBarTab";
import FileSyntaxHighlighter from "./FileSyntaxHighlighter";
import WelcomeVSCTab from "./WelcomeVSCTab";
import { useState } from "react";
import ContextMenu from "./ui/ContextMenu";
import { useAppDispatch } from "../app/store";
import {
  contextMenu,
  setShowContextMenu,
} from "../app/features/showContextMenu";

const OpendFileBar = () => {
  const { openedFiles, clickedFile } = useSelector(fileSelector);
  const [border, setBorder] = useState<boolean>(false);
  const addBorderStyle = () => {
    setBorder((prev) => !prev);
  };
  const dispatch = useAppDispatch();
  const { value } = useSelector(contextMenu);
  const [menuPosition, setMenuPosition] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  return (
    <div
      className={`w-full h-screen border overflow-x-auto overflow-hidden ${
        border ? "border-blue-500" : "border-none"
      }`}
      onClick={addBorderStyle}
    >
      {openedFiles.length ? (
        <>
          <div
            className="flex items-center overflow-x-auto"
            onContextMenu={(e) => {
              e.preventDefault();
              dispatch(setShowContextMenu(true));
              setMenuPosition({ x: e.clientX, y: e.clientY });
            }}
          >
            {openedFiles.map((file) => (
              <>
                <OpendFileBarTab file={file} key={file.id} />
              </>
            ))}
          </div>
          <FileSyntaxHighlighter content={clickedFile.fileContent} />
        </>
      ) : (
        <WelcomeVSCTab />
      )}
      {value && (
        <ContextMenu
          positions={menuPosition}
        />
      )}
    </div>
  );
};

export default OpendFileBar;
