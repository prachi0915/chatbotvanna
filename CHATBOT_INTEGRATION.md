# InternHub Chatbot Widget Integration Guide

This guide shows how to integrate the InternHub Chatbot Widget into your Next.js project2.

## 📋 Setup Steps

### Step 1: Copy the Widget Files

Copy the two provided files to your Next.js project:

```
project2/
├── app/
│   └── components/
│       └── InternHubChatbot/
│           └── ChatbotWidget.tsx          ← Copy here
├── lib/
│   └── chatbot-config.ts                  ← Copy here
```

**Paths:**
- `chatbot-widget.tsx` → `app/components/InternHubChatbot/ChatbotWidget.tsx`
- `chatbot-config.ts` → `lib/chatbot-config.ts`

### Step 2: Update Environment Variables

Add this to your `.env.local`:

```env
# InternHub Chatbot API (adjust URL based on your deployment)
NEXT_PUBLIC_CHATBOT_API_URL=http://localhost:8000
```

For production, update to your actual backend URL:
```env
NEXT_PUBLIC_CHATBOT_API_URL=https://your-backend-domain.com
```

### Step 3: Add ThemeContext (if not already present)

The widget uses your project's `ThemeContext` for dark/light mode sync.

**If you don't have it yet**, create `app/context/ThemeContext.tsx`:

```typescript
'use client';

import React, { createContext, useEffect, useState, ReactNode } from 'react';

interface ThemeContextType {
  isDark: boolean;
  toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextType | null>(null);

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    setIsDark(saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches));
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    localStorage.setItem('theme', !isDark ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark');
  };

  if (!mounted) return <>{children}</>;

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
```

### Step 4: Add Widget to Layout or Root Page

Add the widget to your root layout or a specific page where you want it to appear.

**Option A: Global (add to all pages)**

In `app/layout.tsx`:

```typescript
import { ThemeProvider } from '@/app/context/ThemeContext';
import { ChatbotWidget } from '@/app/components/InternHubChatbot/ChatbotWidget';
import chatbotConfig from '@/lib/chatbot-config';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html>
      <body>
        <ThemeProvider>
          {/* Your existing layout content */}
          {children}
          
          {/* Add the chatbot widget */}
          <ChatbotWidget
            apiBaseUrl={chatbotConfig.apiBaseUrl}
            title={chatbotConfig.title}
            placeholder={chatbotConfig.placeholder}
            position={chatbotConfig.position}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
```

**Option B: Specific Page (e.g., Dashboard)**

In `app/dashboard/page.tsx`:

```typescript
'use client';

import { ChatbotWidget } from '@/app/components/InternHubChatbot/ChatbotWidget';
import chatbotConfig from '@/lib/chatbot-config';

export default function DashboardPage() {
  return (
    <div>
      {/* Your dashboard content */}
      
      <ChatbotWidget
        apiBaseUrl={chatbotConfig.apiBaseUrl}
        title="Ask About Your Data"
        position="bottom-right"
      />
    </div>
  );
}
```

### Step 5: Ensure Tailwind v4 Setup

Verify your `globals.css` includes the required animations:

```css
@layer utilities {
  @keyframes fade-in-scale {
    from {
      opacity: 0;
      transform: scale(0.95);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }

  @keyframes slide-up {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .animate-fade-in-scale {
    animation: fade-in-scale 0.3s ease-out;
  }

  .animate-slide-up {
    animation: slide-up 0.3s ease-out;
  }

  .delay-100 {
    animation-delay: 100ms;
  }

  .delay-200 {
    animation-delay: 200ms;
  }
}
```

## 🎨 Design System

The widget follows your `ui-design.md` spec:

- **Primary Color:** Forest Green (`#16a34a` / `green-600`)
- **Neutrals:** Tailwind Slate (`slate-100`, `slate-900`, etc.)
- **Dark Mode:** Fully supported via `ThemeContext`
- **Shapes:** Rounded corners (`rounded-2xl`, `rounded-xl`)
- **Animations:** Fade-in-scale, slide-up, smooth transitions
- **Typography:** Inter font family

## 🛠️ Customization

### Change Widget Position

```typescript
<ChatbotWidget
  position="bottom-left"  // or "bottom-right"
  // ... other props
/>
```

### Change Colors

Edit the color classes in `ChatbotWidget.tsx`:

For the floating button:
```typescript
className={`
  // Change these:
  bg-green-600 hover:bg-green-700
  // to your preferred color scheme
`}
```

### Change API Endpoint

Update `.env.local`:
```env
NEXT_PUBLIC_CHATBOT_API_URL=https://your-actual-api.com
```

Or pass directly:
```typescript
<ChatbotWidget
  apiBaseUrl="https://your-api.com"
  // ... other props
/>
```

## 🔧 Backend Requirements

This widget expects your backend (FastAPI) to expose these endpoints:

- **POST** `/api/v0/ask`
  - Request: `{ question: string }`
  - Response: `{ question: string, sql: string, results: any[], columns: string[] }`

Make sure your FastAPI backend is running and accessible at the configured `apiBaseUrl`.

## 📱 Testing

1. **Start your Next.js dev server:**
   ```bash
   npm run dev
   ```

2. **Start your FastAPI backend:**
   ```bash
   python app.py
   ```

3. **Open the page** where you added the widget and click the green chat button (bottom-right).

4. **Test a query:**
   - Example: "Show active interns"
   - Check browser console for any errors

## 🐛 Troubleshooting

### Widget doesn't appear
- Check that `ThemeProvider` wraps your page
- Verify `z-50` isn't being overridden by other styles
- Check browser console for errors

### "Error: Failed to get response from chatbot"
- Verify backend is running: `curl http://localhost:8000/health`
- Check `NEXT_PUBLIC_CHATBOT_API_URL` in `.env.local`
- Ensure CORS is enabled on the backend

### Dark mode not working
- Verify `ThemeContext` is properly exported
- Check that `isDark` state is being managed

### Messages not displaying
- Check Network tab for API response shape
- Verify backend returns `results` and `columns` fields

## 📦 Optional Enhancements

### Add Authentication Bearer Token

Modify the fetch call in `ChatbotWidget.tsx`:

```typescript
const token = localStorage.getItem('authToken');
const response = await fetch(`${apiBaseUrl}/api/v0/ask`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`,  // Add this
  },
  body: JSON.stringify({ question: inputValue }),
});
```

### Export Chat History

Add an export button to send messages as JSON:

```typescript
const exportChat = () => {
  const json = JSON.stringify(messages, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'chat-history.json';
  a.click();
};
```

### Add Rate Limiting

Prevent spam:

```typescript
const [lastMessageTime, setLastMessageTime] = useState(0);

const handleSendMessage = async () => {
  const now = Date.now();
  if (now - lastMessageTime < 1000) {
    alert('Please wait before sending another message');
    return;
  }
  setLastMessageTime(now);
  // ... rest of logic
};
```

## 📄 File Structure Summary

After integration, your project should have:

```
project2/
├── app/
│   ├── components/
│   │   └── InternHubChatbot/
│   │       └── ChatbotWidget.tsx
│   ├── context/
│   │   └── ThemeContext.tsx
│   ├── layout.tsx              (updated with widget)
│   └── dashboard/
│       └── page.tsx            (or wherever you added it)
├── lib/
│   └── chatbot-config.ts
├── .env.local                   (with NEXT_PUBLIC_CHATBOT_API_URL)
└── globals.css                  (verified for animations)
```

## ✅ Done!

The chatbot widget is now integrated and ready to use. Users can click the green floating button to open the chat interface and ask questions about your data.
