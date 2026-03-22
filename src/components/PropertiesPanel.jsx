import "./PropertiesPanel.css";

export default function PropertiesPanel({ element, onUpdate }) {
  if (!element) {
    return (
      <aside className="propsPanel">
        <div className="propsEmpty">
          <span>✦</span>
          <p>Select an element to edit it</p>
        </div>
      </aside>
    );
  }

  const props = element.props;

  function change(key, value) {
    onUpdate(element.id, key, value);
  }

  return (
    <aside className="propsPanel">
      <p className="propsTitle">Edit</p>
      <span className="propsBadge">{element.type}</span>

      {element.type === "heading" && (
        <div>
          <Field label="Text"      value={props.text}     onChange={(value) => change("text", value)} />
          <Field label="Size (px)" value={props.fontSize} type="number" onChange={(value) => change("fontSize", Number(value))} />
          <ColorField label="Color" value={props.color}   onChange={(value) => change("color", value)} />
          <CheckField label="Bold"  value={props.bold}    onChange={(value) => change("bold", value)} />
        </div>
      )}

      {element.type === "text" && (
        <div>
          <Field label="Text"      value={props.text}     onChange={(value) => change("text", value)} />
          <Field label="Size (px)" value={props.fontSize} type="number" onChange={(value) => change("fontSize", Number(value))} />
          <ColorField label="Color" value={props.color}   onChange={(value) => change("color", value)} />
          <CheckField label="Bold"  value={props.bold}    onChange={(value) => change("bold", value)} />
        </div>
      )}

      {element.type === "button" && (
        <div>
          <Field label="Text"      value={props.text}     onChange={(value) => change("text", value)} />
          <Field label="Font size" value={props.fontSize} type="number" onChange={(value) => change("fontSize", Number(value))} />
          <ColorField label="Text color"  value={props.color} onChange={(value) => change("color", value)} />
          <ColorField label="Background"  value={props.background}    onChange={(value) => change("background", value)} />
        </div>
      )}

      {element.type === "image" && (
        <div>
          <Field label="URL"        value={props.src}   onChange={(value) => change("src", value)} />
          <Field label="Alt text"   value={props.alt}   onChange={(value) => change("alt", value)} />
          <Field label="Width (px)" value={props.width} type="number" onChange={(value) => change("width", Number(value))} />
        </div>
      )}

      {element.type === "card" && (
        <div>
          <Field label="Title"       value={props.title}  onChange={(value) => change("title", value)} />
          <Field label="Description" value={props.text}   onChange={(value) => change("text", value)} />
          <ColorField label="Background"   value={props.background}     onChange={(value) => change("background", value)} />
          <ColorField label="Border color" value={props.border} onChange={(value) => change("border", value)} />
        </div>
      )}

    </aside>
  );
}

function Field({ label, value, type = "text", onChange }) {
  return (
    <div className="field">
      <label className="fieldLabel">{label}</label>
      <input
        className="fieldInput"
        type={type}
        value={value ?? ""}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}

function ColorField({ label, value, onChange }) {
  return (
    <div className="field">
      <label className="fieldLabel">{label}</label>
      <div className="colorRow">
        <input
          className="colorInput"
          type="color"
          value={value ?? "#000000"}
          onChange={(event) => onChange(event.target.value)}
        />
        <span className="colorHex">{value}</span>
      </div>
    </div>
  );
}

function CheckField({ label, value, onChange }) {
  return (
    <div className="checkRow">
      <input
        type="checkbox"
        checked={!!value}
        onChange={(event) => onChange(event.target.checked)}
        id={label}
      />
      <label htmlFor={label}>{label}</label>
    </div>
  );
}
