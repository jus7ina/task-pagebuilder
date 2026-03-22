import { useState } from "react";
import { DEFAULT_PROPS } from "../constants/elementTypes";

let idCounter = 1;

export function useBuilder() {
  const [elements, setElements] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  function addElement(type) {
    const newElement = {
      id: idCounter++,
      type: type,
      x: 80 + Math.random() * 60,
      y: 80 + Math.random() * 60,
      props: { ...DEFAULT_PROPS[type] },
    };
    setElements([...elements, newElement]);
    setSelectedId(newElement.id);
  }

  function moveElement(id, x, y) {
    const updated = elements.map((element) => {
      if (element.id === id) {
        return { ...element, x, y };
      }
      return element;
    });
    setElements(updated);
  }

  function deleteElement(id) {
    setElements(elements.filter((element) => element.id !== id));
    setSelectedId(null);
  }

  function updateElementProp(id, key, value) {
    const updated = elements.map((element) => {
      if (element.id === id) {
        return { ...element, props: { ...element.props, [key]: value } };
      }
      return element;
    });
    setElements(updated);
  }

  const selectedElement = elements.find((element) => element.id === selectedId) || null;

  return {
    elements,
    selectedId,
    selectedElement,
    setSelectedId,
    addElement,
    moveElement,
    deleteElement,
    updateElementProp,
  };
}
