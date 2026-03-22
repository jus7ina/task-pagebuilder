import "./ElementContent.css";

export default function ElementContent({ element }) {
  const props = element.props;

  if (element.type === "heading") {
    return (
      <h2 className="elHeading" style={{ fontSize: props.fontSize, color: props.color, fontWeight: props.bold ? 700 : 400 }}>
        {props.text}
      </h2>
    );
  }

  if (element.type === "text") {
    return (
      <p className="elText" style={{ fontSize: props.fontSize, color: props.color, fontWeight: props.bold ? 600 : 400 }}>
        {props.text}
      </p>
    );
  }

  if (element.type === "button") {
    return (
      <button className="elButton" style={{ fontSize: props.fontSize, color: props.color, background: props.background }}>
        {props.text}
      </button>
    );
  }

  if (element.type === "image") {
    return (
      <img className="elImage" src={props.src} alt={props.alt} draggable={false} style={{ width: props.width }} />
    );
  }

  if (element.type === "card") {
    return (
      <div className="elCard" style={{ background: props.background, border: `1.5px solid ${props.border}` }}>
        <strong className="elCardTitle">{props.title}</strong>
        <span className="elCardText">{props.text}</span>
      </div>
    );
  }

  return null;
}
