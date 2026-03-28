// Project Dependencies Reference
// Use these versions (or newer) for the chatbot widget to work correctly

{
  "dependencies": {
    // Core
    "next": ">=14.0.0",
    "react": ">=18.0.0",
    "react-dom": ">=18.0.0",

    // UI & Styling
    "tailwindcss": "^4.0.0",  // Must be v4 for the design system

    // Optional but recommended
    "@tailwindcss/forms": "^0.5.0",  // For better form styling
  },
  "devDependencies": {
    "typescript": "^5.0.0",
    "@types/react": "^18.0.0",
    "@types/node": "^20.0.0",
  }
}

// ─────────────────────────────────────────────────────────────────
// Installation Commands
// ─────────────────────────────────────────────────────────────────

// If starting a new Next.js project:
// npx create-next-app@latest project2 --typescript --tailwind --app

// If adding to existing project, ensure Tailwind v4 is installed:
// npm install tailwindcss@^4 -D
// npx tailwindcss init -p

// ─────────────────────────────────────────────────────────────────
// Tailwind Config (tailwind.config.ts)
// ─────────────────────────────────────────────────────────────────

// The chatbot works with standard Tailwind v4 config.
// Minimal example:
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#dcfce7',
          600: '#16a34a',  // Forest Green
          700: '#15803d',
        },
      },
    },
  },
  plugins: [],
};
export default config;

// ─────────────────────────────────────────────────────────────────
// Backend Requirements
// ─────────────────────────────────────────────────────────────────

// The chatbot widget requires the following backend endpoints:

// POST /api/v0/ask
// Request body:  { "question": "Show active interns" }
// Response:      { "question": "...", "sql": "...", "results": [...], "columns": [...] }

// ✅ The Python FastAPI backend (app.py) already has this!

// ─────────────────────────────────────────────────────────────────
// Environment Variables
// ─────────────────────────────────────────────────────────────────

// .env.local:
NEXT_PUBLIC_CHATBOT_API_URL=http://localhost:8000

// For production:
NEXT_PUBLIC_CHATBOT_API_URL=https://your-api-domain.com

// ─────────────────────────────────────────────────────────────────
// Browser Support
// ─────────────────────────────────────────────────────────────────

// The widget uses standard Web APIs:
// - Fetch API (all modern browsers)
// - LocalStorage (all modern browsers)
// - CSS Grid/Flexbox (all modern browsers)
// - CSS Custom Properties (all modern browsers)

// Minimum browser versions:
// - Chrome/Edge: 88+
// - Firefox: 87+
// - Safari: 14+
// - Mobile browsers: Same as above

// ─────────────────────────────────────────────────────────────────
// Performance Notes
// ─────────────────────────────────────────────────────────────────

// Bundle size impact:
// - ChatbotWidget.tsx: ~8KB (minified)
// - use-chatbot.ts: ~2KB
// - chatbot-config.ts: <1KB
// Total: ~11KB minified (before gzip: ~4KB)

// No external dependencies required (uses native React + Fetch API)

// ─────────────────────────────────────────────────────────────────
// Access & Security Notes
// ─────────────────────────────────────────────────────────────────

// ⚠️ CORS:
// The API must allow requests from your frontend domain.
// Backend (app.py) has CORS enabled for testing:
// app.add_middleware(
//   CORSMiddleware,
//   allow_origins=["*"],  // Change for production
//   allow_credentials=True,
//   allow_methods=["*"],
//   allow_headers=["*"],
// )

// ⚠️ Authentication:
// Currently, the widget works without auth (testing mode).
// To add auth:
// 1. Store JWT in localStorage
// 2. Pass in fetch headers: 'Authorization': 'Bearer <token>'
// 3. Update backend to require auth on /api/v0 endpoints

// ─────────────────────────────────────────────────────────────────
// Customization Guide
// ─────────────────────────────────────────────────────────────────

// Change primary color (Forest Green → another color):
// In ChatbotWidget.tsx, replace:
//   bg-green-600 hover:bg-green-700
//   focus:ring-green-600
// With your preferred Tailwind color (e.g., blue-600, purple-600)

// Change widget position:
// <ChatbotWidget position="bottom-left" />

// Change API endpoint:
// <ChatbotWidget apiBaseUrl="https://my-api.com" />

// ─────────────────────────────────────────────────────────────────
