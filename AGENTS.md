<!-- intent-skills:start -->
## Skill Loading

Before editing files for a substantial task:
- Run `npx @tanstack/intent@latest list` from the workspace root to see available local skills.
- If a listed skill matches the task, run `npx @tanstack/intent@latest load <package>#<skill>` before changing files.
- Use the loaded `SKILL.md` guidance while making the change.
- Monorepos: when working across packages, run the skill check from the workspace root and prefer the local skill for the package being changed.
- Multiple matches: prefer the most specific local skill for the package or concern you are changing; load additional skills only when the task spans multiple packages or concerns.
<!-- intent-skills:end -->

# Workspace Frontend Guidelines

When writing frontend code (React components, UI, styling) in this repository:

1. **Always Use Shadcn UI**:
   - Check `components/ui/` for existing components.
   - If a component is needed and not yet installed, proactively install it via `npx shadcn add <component-name> -y`.
   - Never write raw HTML elements (e.g. `<input>`, `<button>`, `<label>`) when Shadcn components exist. Import them from `@/components/ui/*`.

2. **Strictly Adhere to Theme in `src/App.css`**:
   - Use semantic color tokens: `bg-background`, `text-foreground`, `bg-card`, `text-card-foreground`, `bg-primary`, `text-primary-foreground`, `border-border`, `border-input`, `ring-ring`.
   - Never hardcode arbitrary color classes (e.g. `bg-blue-500`, `text-gray-700`, `border-slate-300`).
   - Use custom theme gradients and effects when appropriate: `bg-gradient-primary`, `hover:shadow-glow`.
   - The default font is **Lexend** (`font-sans`).
