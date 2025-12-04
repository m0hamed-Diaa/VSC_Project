import { setShowContextMenu } from "./app/features/showContextMenu";
import { useAppDispatch } from "./app/store";
import OpendFileBar from "./components/OpendFileBar";
import RecursiveComponent from "./components/RecursiveComponent";
import ResizablePanel from "./components/ResizablePanel";
import { fileTree } from "./data/fileTree";
import ToggleButton from "./ToggleToDark/Toggle";

function App() {
  const dispatch = useAppDispatch();
  return (
    <div
      className="relative"
      onContextMenu={(e) => e.preventDefault()}
      onClick={() => dispatch(setShowContextMenu(false))}
    >
      <div className="fixed right-4 bottom-4 z-[99999]">
        <ToggleButton />
      </div>
      <ResizablePanel
        showLeftPanel={true}
        leftBanel={<RecursiveComponent fileTree={fileTree} />}
        rightBanel={<OpendFileBar />}
      />
    </div>
  );
}

export default App;
