# Matrika Central Station

Matrika Central Station is a React Kanban board inspired by vintage heritage railway stations. The three destinations are Ticket Office, On the Platform, and Arrived.

## Features

- Create, edit, and delete tasks
- Drag tasks between columns and reorder them within a column
- Save the board in browser LocalStorage
- Undo and redo changes during the current session
- View task priorities and a live summary of the board
- Use the responsive railway themed interface on desktop, tablet, and mobile

## Technology

- React and React DOM
- Vite with the React plugin
- JavaScript, CSS, and SVG
- Oxlint for linting

## Getting started

Use Node.js 20.19 or later in the 20.x release line, or Node.js 22.12 or later. Git is also required to clone the repository.

Replace `OWNER` and `REPOSITORY` with the GitHub repository details.

```bash
git clone https://github.com/OWNER/REPOSITORY.git matrika-central-station
cd matrika-central-station
npm ci
npm run dev
```

Open the local URL printed by Vite. Use these commands to create and preview a production build.

```bash
npm run build
npm run preview
```

Run `npm run lint` to check the source with Oxlint.

## Project structure

```text
src/
  App.jsx                    Board state, history, persistence, and station header
  main.jsx                   React entry point
  index.css                  Visual styling and responsive layouts
  components/
    Board.jsx                Renders the destinations
    Column.jsx               Destination, task creation, and drop target
    TaskCard.jsx             Ticket display, editing, and drag handling
    StationCanopy.jsx        Decorative station canopy SVG
  data/
    initialData.js           Initial board and sample tasks
public/
  matrika-icon.svg                Browser icon
index.html                   Vite HTML entry point
vite.config.js               Vite configuration
```

The board is saved in the browser's LocalStorage. Undo and redo history lasts for the current session.

## Deployment

GitHub Pages is planned for the initial deployment. Deployment configuration is not included yet.
