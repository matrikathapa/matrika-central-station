# 🚉 Matrika Central Station

A vintage heritage railway station-inspired Kanban board built with **React and Vite**.

Matrika Central Station transforms everyday task management into a railway journey. Organise tasks across three destinations: **Ticket Office**, **On the Platform**, and **Arrived**.

## ✨ Features

- **Task Management:** Create, edit, and delete tasks.
- **Drag and Drop:** Move tasks between columns and reorder them within a column.
- **Undo & Redo:** Reverse or restore recent board changes.
- **Local Storage:** Automatically preserve your board data in the browser.
- **Task Priorities:** Identify task priorities at a glance.
- **Live Board Summary:** Track tasks across all three destinations.
- **Empty States:** Display contextual messages when a column has no tasks.
- **Responsive Design:** Enjoy the experience across desktop, tablet, and mobile devices.
- **Custom Visual Identity:** A vintage railway station aesthetic with a station clock, departure-board-inspired summary, and ticket-style task cards.

## 🛠️ Built With

- **React** — UI development and component-based architecture.
- **JavaScript** — Application logic and state management.
- **Vite** — Development server and build tooling.
- **CSS** — Styling, layouts, and responsive design.
- **SVG** — Scalable visual elements and icons.
- **Oxlint** — Code linting.

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) — Version 20.19+ or 22.12+.
- npm — Included with Node.js.
- Git — To clone the repository.

### Installation

1. Clone the repository:

```bash
git clone https://github.com/matrikathapa/matrika-central-station.git
```

2. Navigate to the project directory:

```bash
cd matrika-central-station
```

3. Install dependencies:

```bash
npm ci
```

4. Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal to explore the application.

### Production Build

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

### Linting

Run Oxlint to check the source code:

```bash
npm run lint
```

## 📁 Project Structure

```text
matrika-central-station/
├── public/
│   └── matrika-icon.svg
├── src/
│   ├── components/
│   │   ├── Board.jsx
│   │   ├── Column.jsx
│   │   ├── TaskCard.jsx
│   │   └── StationCanopy.jsx
│   ├── data/
│   │   └── initialData.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## 💾 Data Persistence

The board uses the browser's **LocalStorage** to preserve tasks between visits.

Undo and redo history is maintained during the current session.

## 🌐 Deployment

This project is deployed on **Netlify**.

- **Live Website:** https://matrika-central-station.netlify.app/
- **Source Code:** https://github.com/matrikathapa/matrika-central-station

Continuous deployment is enabled through GitHub. Every push to the `main` branch automatically triggers a new production deployment.

## 👩‍💻 Author

**Matrika**

GitHub: [@matrikathapa](https://github.com/matrikathapa)

---

*Every task has a destination. Every journey has a place to arrive.*


## 🚂 Live Demo

**[Visit Matrika Central Station](https://matrika-central-station.netlify.app/)**

Explore the interactive Kanban Board, manage tasks across platforms, and experience the heritage railway station-inspired interface.