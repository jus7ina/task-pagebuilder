import { ELEMENT_TYPES } from "../constants/elementTypes";
import "./Sidebar.css";

export default function Sidebar({ onAdd }) {
  return (
    <aside className="sidebar">
      <p className="sidebarTitle">Elements</p>

      {ELEMENT_TYPES.map((item) => (
        <button key={item.type} className="sidebarBtn" onClick={() => onAdd(item.type)}>
          <span className="sidebarIcon">{item.icon}</span>
          <span>{item.label}</span>
        </button>
      ))}

      <p className="sidebarHint">Click to add an element</p>
    </aside>
  );
}
