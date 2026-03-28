# InternHub Chatbot UI Design System

This document outlines the UI and design guidelines for building the InternHub Chatbot, ensuring it seamlessly merges with the existing platform's theme.

## 1. Core Identity & Vibe
- **Style:** Modern, clean, and professional.
- **Theme Support:** Must strictly support both Light and Dark modes.
- **Shapes:** Soft and approachable (heavy use of large border radii).
- **Interactions:** Smooth, animated entrances for messages and hover states.

## 2. Color Palette
The platform uses Tailwind CSS v4 with a custom Forest Green primary color and Slate neutrals.

### Primary (Forest Green)
- **Base / Buttons / User Messages:** `primary-600` (`#16a34a`)
- **Hover States:** `primary-700` (`#15803d`)
- **Light Accents / Backgrounds:** `primary-50` to `primary-100`

### Neutrals (Tailwind Slate)
- **Light Theme Background:** `slate-100` (`#f1f5f9`)
- **Light Theme Surface (Cards/Bot Messages):** White (`#ffffff`)
- **Light Theme Borders:** `slate-200`
- **Dark Theme Background:** `slate-950` (`#020617`)
- **Dark Theme Surface (Cards/Bot Messages):** `slate-900`
- **Dark Theme Borders:** `slate-800`

### Text
- **Light Theme:** `slate-900` (headings), `slate-500` (muted)
- **Dark Theme:** White/`slate-100` (headings), `slate-400` (muted)

## 3. Typography
- **Font Family:** `Inter`, system-ui, sans-serif.
- **Sizes:** `text-sm` for standard chat messages, `text-xs` for timestamps.

## 4. Shapes & Structure
**Border Radii are critical to the InternHub look:**
- **Buttons / Inputs:** `rounded-xl` (12px)
- **Cards / Containers:** `rounded-2xl` (16px)
- **Chat Bubbles:** `rounded-2xl` overall. To denote direction, use a sharp corner (e.g., User message: `rounded-br-none`, Bot message: `rounded-bl-none`).

**Shadows:**
- Default surfaces should have `shadow-sm`.
- Hover interactions should elevate to `shadow-md`.

## 5. Components Application (Chatbot Specifics)

### Chat Window / Popover
- **Container:** `bg-white dark:bg-slate-900`
- **Border:** `border border-slate-200 dark:border-slate-800`
- **Shape:** `rounded-2xl shadow-lg`

### Messages
- **Bot Message Bubble:**
  `bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl rounded-bl-sm p-4 text-sm shadow-sm`
- **User Message Bubble:**
  `bg-primary-600 text-white rounded-2xl rounded-br-sm p-4 text-sm shadow-sm`

### Input Area
- **Container:** Should be separated from the chat log via a subtle top border (`border-t border-slate-100 dark:border-slate-800`).
- **Input Field:** Use the existing `Input` component style (`rounded-xl`, `bg-transparent`, focus rings `focus-visible:ring-primary-500`).
- **Send Button:** Use the existing `Button` component with `variant="primary"` and `size="md"` or a custom icon button with `rounded-full hover:bg-slate-100 dark:hover:bg-slate-800`.

## 6. Animations
The `globals.css` file already has built-in animations that should be used:
- When the chatbot opens: `animate-fade-in-scale`
- When new messages appear: `animate-slide-up`

### Scrollbars
Inherits standard custom thin scrollbar. Do not override:
- Thumb: `bg-slate-300 dark:bg-slate-700`
- Rounded: `rounded-full`
