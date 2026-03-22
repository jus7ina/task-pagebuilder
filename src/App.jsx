import { useBuilder } from "./hooks/useBuilder";
import Sidebar from "./components/Sidebar";
import Canvas from "./components/Canvas";
import PropertiesPanel from "./components/PropertiesPanel";
import "./App.css";

export default function App() {
  const {
    elements,
    selectedId,
    selectedElement,
    setSelectedId,
    addElement,
    moveElement,
    deleteElement,
    updateElementProp,
  } = useBuilder();

  return (
    <div className="app">

      <header className="header">
        <div className="logo">
          <span className="logoIcon">W</span>
          <span className="logoName">WebBuilder</span>
        </div>

        <span className="status">
          {elements.length === 0 ? "Empty canvas" : `${elements.length} elements on canvas`}
        </span>

        <button className="saveBtn" onClick={() => alert("Save clicked!")}>
          Save
        </button>
      </header>

      <main className="main">
        <Sidebar onAdd={addElement} />
        <Canvas
          elements={elements}
          selectedId={selectedId}
          onSelect={setSelectedId}
          onDeselect={() => setSelectedId(null)}
          onMove={moveElement}
          onDelete={deleteElement}
        />
        <PropertiesPanel element={selectedElement} onUpdate={updateElementProp} />
      </main>

    </div>
  );
}
