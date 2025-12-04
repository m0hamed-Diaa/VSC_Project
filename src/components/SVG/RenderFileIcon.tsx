import { FileIcon, defaultStyles } from "react-file-icon";
import FolderIcon from "./FileIcon";

interface IProps {
  fileName: string;
  size?: number;
  isFolder?: boolean;
  isOpen?: boolean;
}

const RenderFileIcon = ({ fileName, size = 14, isFolder, isOpen }: IProps) => {
  const extension = fileName.split(".").pop()?.toLowerCase();

  // Dynamic style override
  const iconStyle =
    (defaultStyles as Record<string, unknown>)[extension || "default"] ||
    defaultStyles.txt;
  if (isFolder && isOpen) {
    <FolderIcon />
  }
  return (
    <div style={{ width: size, height: size }}>
      <FileIcon extension={extension} {...iconStyle} />
    </div>
  );
};

export default RenderFileIcon;
