export const ELEMENT_TYPES = [
  { type: "heading", label: "Heading", icon: "H1" },
  { type: "text",    label: "Text",    icon: "¶"  },
  { type: "button",  label: "Button",  icon: "▶"  },
  { type: "image",   label: "Image",   icon: "⬜" },
  { type: "card",    label: "Card",    icon: "▭"  },
];

export const DEFAULT_PROPS = {
  heading: {
    text: "New Heading",
    fontSize: 36,
    color: "#0f172a",
    bold: true,
  },
  text: {
    text: "Write your text here.",
    fontSize: 16,
    color: "#475569",
    bold: false,
  },
  button: {
    text: "Click me",
    fontSize: 15,
    color: "#ffffff",
    background: "#2563eb",
  },
  image: {
    src: "https://placehold.co/300x180/e2e8f0/94a3b8?text=Image",
    alt: "Image",
    width: 300,
  },
  card: {
    title: "Card Title",
    text: "Description goes here",
    background: "#f8fafc",
    border: "#e2e8f0",
  },
};
