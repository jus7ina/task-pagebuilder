import { useRef } from "react";
import ElementContent from "./ElementContent";
import "./CanvasElement.css";

export default function CanvasElement({ element, isSelected, onSelect, onMove, onDelete }) {
  const dragOffset = useRef(null);

  function handleMouseDown(event) {
    event.stopPropagation();
    onSelect(element.id);
    dragOffset.current = { x: event.clientX - element.x, y: event.clientY - element.y };

    function onMouseMove(event) {
      onMove(element.id, event.clientX - dragOffset.current.x, event.clientY - dragOffset.current.y);
    }

    function onMouseUp() {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    }

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  }

  return (
    <div
      className={`elementWrapper${isSelected ? " elementWrapperSelected" : ""}`}
      style={{ left: element.x, top: element.y }}
      onMouseDown={handleMouseDown}
    >
      {isSelected && (
        <button
          className="deleteBtn"
          onMouseDown={(event) => event.stopPropagation()}
          onClick={(event) => { event.stopPropagation(); onDelete(element.id); }}
        >
          ×
        </button>
      )}
      <ElementContent element={element} />
    </div>
  );
}
