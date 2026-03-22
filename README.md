# WebBuilder – Page Builder App

This is a drag-and-drop page builder I made as a practice project while learning React. The idea is simple: you pick elements from a sidebar, drop them on a canvas, move them around, and edit their properties. Kind of like a very basic version of tools like Webflow or Wix.

---

## What it does

- You can add 5 types of elements to the canvas: **Heading**, **Text**, **Button**, **Image**, and **Card**
- Each element can be **dragged** around the canvas freely
- When you click an element, a **Properties Panel** opens on the right where you can edit things like text, font size, color, background, etc.
- You can **delete** elements you no longer need
- A small status bar in the header shows how many elements are currently on the canvas

---

## Tech stack

- **React 19** – for building the UI and managing state
- **Vite** – for running the dev server and building the project
- **Plain CSS** – no UI library, I styled everything myself

---

## Project structure

```
src/
  components/       # All the visual parts (Sidebar, Canvas, PropertiesPanel, etc.)
  hooks/            # useBuilder.js – handles all the app logic (add, move, delete, update)
  constants/        # elementTypes.js – list of elements and their default values
  App.jsx           # Main component that puts everything together
```

The main logic lives in `useBuilder.js` – it's a custom hook that manages the list of elements and what's currently selected.

---

## How to run it

```bash
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser.

---

## What I learned building this

- How to use custom hooks to keep component logic separate and clean
- How drag-and-drop works with mouse events
- How to manage shared state across multiple components
- How to conditionally render panels based on what's selected

---

## Known limitations

- There's no save functionality yet (the Save button just shows an alert)
- The page refreshes and loses everything – no localStorage or backend
- No undo/redo

These are things I'd like to add later.
