import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels";
import type { ReactNode } from "react";

interface IProps {
  defaultLayout?: number[] | undefined;
  leftBanel: ReactNode;
  rightBanel: ReactNode;
  showLeftPanel: boolean;
}

const ResizablePanel = ({
  defaultLayout = [30, 70],
  leftBanel,
  rightBanel,
  showLeftPanel = true,
}: IProps) => {
  const onLayout = (sizes: number[]) => {
    document.cookie = `react-resizable-panels:layout-${JSON.stringify(sizes)}`;
  };
  return (
    <PanelGroup
      direction="horizontal"
      onLayout={onLayout}
      autoSaveId="condition"
    >
      {showLeftPanel && (
        <>
          <Panel defaultSize={defaultLayout[0]} collapsible>
            <div className="h-screen w-64">{leftBanel}</div>
          </Panel>
          <PanelResizeHandle className="border-r-2 dark:border-[#333] border-[#666]" />
        </>
      )}
      <Panel defaultSize={defaultLayout[1]}>{rightBanel}</Panel>
    </PanelGroup>
  );
};

export default ResizablePanel;
