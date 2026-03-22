import CanvasElement from "./CanvasElement";
import "./Canvas.css";

export default function Canvas({ elements, selectedId, onSelect, onDeselect, onMove, onDelete }) {
  return (
    <div className="canvas" onMouseDown={onDeselect}>

      {elements.length === 0 && (
        <div className="canvasEmpty">
          <p>⬚</p>
          <p>Click an element on the left to add it</p>
        </div>
      )}

      {elements.map((element) => (
        <CanvasElement
          key={element.id}
          element={element}
          isSelected={element.id === selectedId}
          onSelect={onSelect}
          onMove={onMove}
          onDelete={onDelete}
        />
      ))}

    </div>
  );
}
