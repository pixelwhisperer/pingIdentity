# 🎯 Interactive Skill Tree Builder

A modern, interactive web application for creating and managing personalized skill trees. Build your learning path, connect prerequisites, and track your progress visually.

![React](https://img.shields.io/badge/React-19.2.0-blue)
![Vite](https://img.shields.io/badge/Vite-7.2.2-purple)
![React Flow](https://img.shields.io/badge/React%20Flow-Latest-green)
![Tests](https://img.shields.io/badge/Tests-Passing-success)

## ✨ Features

### Core Features
- **📝 Skill Node Creation**: Add skills with customizable properties (name, description, cost, level)
- **🔗 Prerequisite Connections**: Drag and drop to create prerequisite relationships between skills
- **🎨 Visual Feedback**: Color-coded nodes showing locked/unlocked status
- **🔓 Unlock Logic**: Click nodes to unlock them (only if prerequisites are met)
- **💾 Auto-Save**: Automatic persistence to localStorage with seamless reload
- **🎯 Interactive Canvas**: Drag nodes to arrange, zoom, pan, and navigate your skill tree

### Advanced Features
- **🚫 Cycle Detection**: Prevents circular dependencies with real-time validation and user feedback
- **🔍 Search & Filter**: Search skills by name or description with path highlighting
- **📊 Statistics**: Real-time display of total skills and connections
- **📱 Responsive Design**: Clean, modern UI that works across different screen sizes

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd skill-tree-builder
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 🧪 Testing

Run the test suite:
```bash
npm test
```

Run tests with UI:
```bash
npm run test:ui
```

Run tests with coverage:
```bash
npm run test:coverage
```

## 📖 How to Use

1. **Add Skills**: Use the form in the left sidebar to add new skills with:
   - Name (required)
   - Description (optional)
   - Cost (skill points required)
   - Level (difficulty level 1-10)

2. **Create Connections**:
   - Drag from the bottom handle of a prerequisite skill
   - Drop on the top handle of the dependent skill
   - The system will prevent circular dependencies

3. **Unlock Skills**:
   - Click on a skill node to unlock it
   - Skills can only be unlocked if all prerequisites are met
   - Unlocked skills turn green

4. **Search Skills**:
   - Use the search bar to filter skills
   - Matching skills and their prerequisite paths are highlighted
   - Non-matching skills are dimmed

5. **Navigate**:
   - Drag the canvas to pan
   - Use mouse wheel to zoom
   - Use the minimap for quick navigation

## 🏗️ Project Structure

```
skill-tree-builder/
├── src/
│   ├── components/          # React components
│   │   ├── SkillNode.jsx   # Custom skill node component
│   │   ├── SkillTreeCanvas.jsx  # Main canvas with React Flow
│   │   ├── AddSkillForm.jsx     # Form for adding skills
│   │   ├── SearchBar.jsx        # Search functionality
│   │   ├── Toolbar.jsx          # Toolbar with stats and actions
│   │   └── Toast.jsx            # Toast notifications
│   ├── hooks/               # Custom React hooks
│   │   └── useSkillTree.js # Main state management hook
│   ├── utils/               # Utility functions
│   │   ├── graphUtils.js   # Graph algorithms (cycle detection, etc.)
│   │   └── storage.js      # localStorage utilities
│   ├── __tests__/          # Unit tests
│   │   ├── graphUtils.test.js
│   │   ├── storage.test.js
│   │   ├── SkillNode.test.jsx
│   │   └── AddSkillForm.test.jsx
│   ├── App.jsx             # Main application component
│   └── main.jsx            # Application entry point
├── package.json
├── vite.config.js
├── vitest.config.js
└── README.md
```

## 📚 Understanding the Code

### Key Concepts

**1. Skills (Nodes)**
- Each skill is a "node" in the graph
- Has properties: name, description, cost, level, locked/unlocked status
- Displayed as colored boxes on the canvas

**2. Prerequisites (Edges)**
- Connections between skills showing "must complete X before Y"
- Represented as arrows from prerequisite → dependent skill
- Example: "JavaScript Basics" → "React Fundamentals"

**3. Cycle Detection**
- Prevents circular dependencies (A → B → C → A)
- Uses Depth-First Search (DFS) algorithm
- Shows error message if user tries to create a cycle

### Main Files Explained

**`src/App.jsx`** - The main component
- Combines all parts of the app
- Shows the sidebar (form + instructions) and canvas
- Handles the overall layout

**`src/hooks/useSkillTree.js`** - The brain of the app
- Manages all state (skills, connections, search)
- Handles adding/removing skills
- Checks prerequisites before unlocking
- Saves/loads from localStorage

**`src/utils/graphUtils.js`** - Graph algorithms
- `wouldCreateCycle()` - Checks if a connection would create a loop
- `arePrerequisitesMet()` - Checks if a skill can be unlocked
- `searchNodes()` - Finds skills matching search query
- `getNodePath()` - Gets all prerequisites for a skill

**`src/components/SkillTreeCanvas.jsx`** - The visual canvas
- Uses React Flow library for the graph
- Handles drag-and-drop, zoom, pan
- Highlights skills during search

**`src/components/SkillNode.jsx`** - Individual skill display
- Shows skill name, description, level, cost
- Changes color based on locked/unlocked status
- Has connection handles (top = input, bottom = output)

## 🛠️ Tech Stack

- **Framework**: React 19.2.0 with Hooks
- **Build Tool**: Vite 7.2.2
- **Graph Visualization**: React Flow (@xyflow/react)
- **Testing**: Vitest + React Testing Library
- **Code Quality**: ESLint + Prettier
- **State Management**: React Hooks (useState, useCallback, useEffect)
- **Storage**: Browser localStorage API

## ✅ Completed Requirements

### Core Requirements
- ✅ Skill node creation with form input
- ✅ Prerequisite connections via drag-and-drop
- ✅ Navigation and interaction (click to unlock)
- ✅ Visual locked/unlocked status
- ✅ localStorage persistence (auto-save/load)
- ✅ Unit tests for components and logic

### Extension Features
- ✅ **Cycle Detection**: Prevents circular dependencies with validation and toast notifications
- ✅ **Search and Filter**: Search bar with node filtering and prerequisite path highlighting

## 🧠 AI Tool Disclosure

This project was developed with assistance from Claude Sonnet 4.5 by Anthropic. AI assistance was used for:

- Project scaffolding and initial setup
- Component architecture and structure
- Implementation of graph algorithms (cycle detection, path finding)
- Writing unit tests
- Code formatting and best practices
- Documentation

All code has been reviewed, tested, and validated to ensure quality and correctness.

## 🎨 Design Decisions

1. **React Flow**: Chosen for robust graph visualization with built-in features like zoom, pan, and minimap
2. **Custom Hooks**: Centralized state management in `useSkillTree` for better code organization
3. **Cycle Detection**: Implemented using DFS algorithm to prevent invalid graph structures
4. **Auto-save**: Debounced saves to localStorage on every state change for seamless persistence
5. **Component Composition**: Small, focused components for better maintainability and testing

