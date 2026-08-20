---
name: shadcn-frontend-theme
description: >-
  Use this skill whenever creating, modifying, or refactoring frontend UI components,
  pages, and styling in this repository. Enforces using shadcn UI components and adhering
  strictly to the theme design system defined in src/App.css.
---

# Shadcn UI & Theme Consistency Workflow

Follow this guide whenever developing frontend features or components in this project.

## 1. Always Use Shadcn UI Components

- **Never create raw/native HTML elements** for interactive UI if a Shadcn component exists (e.g., use `<Button />`, `<Input />`, `<Label />`, `<Card />` instead of `<button>`, `<input>`, `<label>`, `<div className="card">`).
- **Check existing components** in `components/ui/` before building.
- **Install missing Shadcn components** if needed:
  ```bash
  npx shadcn add <component-name> -y
  ```
  *(Example: `npx shadcn add card dialog popover select -y`)*
- Import components using the `@/components/ui/...` path alias.

---

## 2. Adhere to `src/App.css` Theme Tokens

Never hardcode raw Tailwind color values (e.g. `bg-blue-600`, `text-slate-700`, `border-gray-200`). Always use semantic theme classes mapped from `src/App.css`:

| UI Element | Semantic Class | Notes |
| :--- | :--- | :--- |
| **Page Background** | `bg-background text-foreground` | Root containers & body |
| **Secondary Background** | `bg-background-secondary` | Section backgrounds |
| **Card / Container** | `bg-card text-card-foreground border-border` | Cards & panels |
| **Primary Action** | `bg-primary text-primary-foreground` | Main CTAs & active states |
| **Gradient Button / Accent** | `bg-gradient-primary text-primary-foreground hover:shadow-glow` | Featured buttons |
| **Secondary Action** | `bg-secondary text-secondary-foreground` | Cancel / alternative buttons |
| **Form Inputs** | `bg-background border-input text-foreground focus-visible:ring-ring` | Input fields |
| **Borders & Dividers** | `border-border` | Component borders |
| **Typography & Fonts** | `font-sans` (Lexend) | Default font family |

---

## 3. Component Design Checklist

1. [ ] Use Shadcn primitive components (`@/components/ui/*`).
2. [ ] Apply theme colors (`bg-card`, `bg-primary`, `border-border`, `text-foreground`, etc.).
3. [ ] Support both Light & Dark themes seamlessly through CSS variable classes.
4. [ ] Ensure full responsiveness with proper mobile-first flex/grid layouts.
5. [ ] Maintain typography with Lexend font and clean spacing.
