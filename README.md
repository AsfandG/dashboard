2. Configure the Mock Backend
   The project uses json-server to simulate a REST API. Ensure your db.json file is in the root directory.

To start the API server:

Bash
npx json-server --watch db.json --port 3001
Note: The frontend is configured to communicate with http://localhost:3001. Keep this terminal window open.

3. Start the Development Server
   In a new terminal window, start the React application:

Bash
npm run dev
The application will usually be available at http://localhost:5173.

💡 Key Features Implemented

1. State Management (Zustand)
   Used to track global data that needs to be accessed across disjointed components:

Selected Project: Synchronizes the main list with the detail view.

User Data: Manages XP and profile info for the Navbar and Progress cards.

UI State: Controls sidebar toggles and active navigation links.

2. Performance Optimizations
   Lazy Loading: ActivityList and Leaderboard are loaded only when needed using React.lazy and Suspense.

Memoization: High-frequency components use React.memo to prevent unnecessary re-renders.

Optimized Selectors: Zustand selectors ensure components only re-render when their specific data slice changes.

3. Interactive UX
   Draggable Progress Bar: A custom-built TypeScript component that allows users to manually adjust XP values with real-time feedback.

Leaderboard Rankings: Fetched dynamically with specialized "Winner" badges for top-ranked users.

Responsive Layout: A mobile-first grid system that adapts from a single column (mobile) to a complex dashboard layout (desktop).

📊 API Reference
The application expects the following structure from db.json:

Endpoint Method Description
/projects GET Returns list of test projects
/leaderboard GET Returns ranked user list
