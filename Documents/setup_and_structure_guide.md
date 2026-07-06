# Project Setup and Structure Guide

This document outlines the directory structure of the project, details the pathing decisions for components and styles, and provides setup instructions for TypeScript, Tailwind CSS, and shadcn CLI.

---

## 1. Default Paths

### Components Path
- **Default Path**: `src/components/ui`
- **Path Alias**: `@/components/ui/*`

### Styles Path
- **Default Path**: `src/index.css`
- **Tailwind Setup**: Tailwind CSS v4 `@import "tailwindcss";`

---

## 2. Why `/components/ui` is Important

When using a component library architecture like **shadcn/ui**, it is highly recommended to place base component primitives inside `/components/ui` (specifically `src/components/ui` in `src`-based structures) for several critical reasons:

1. **Shadcn CLI Standards**: The shadcn CLI (`npx shadcn@latest add`) defaults to using the `components/ui` subdirectory. Keeping this convention ensures that future automated additions or updates to your UI component library work flawlessly without manual intervention.
2. **Separation of Concerns**: Primitive UI components (such as buttons, inputs, cards, dialogs) should be separated from page-level sections (such as `Hero`, `Navbar`, `Projects`) and business logic.
3. **Clean Architecture**: Having a dedicated folder prevents clutter in the main `components/` directory, allowing developers to immediately identify which files are low-level UI elements versus high-level layout/interactive blocks.

---

## 3. Project Configuration Setup

### TypeScript Setup
To support path aliases like `@/*` resolving to `src/*`, the following steps were configured:

1. In `tsconfig.app.json` (under `compilerOptions`), we configured `baseUrl` and `paths`:
   ```json
   {
     "compilerOptions": {
       "baseUrl": ".",
       "paths": {
         "@/*": ["./src/*"]
       }
     }
   }
   ```
2. In `vite.config.ts`, we resolved the `@` symbol using Node's `path` utility:
   ```typescript
   import path from 'path'
   import { defineConfig } from 'vite'

   export default defineConfig({
     resolve: {
       alias: {
         '@': path.resolve(__dirname, './src'),
       },
     },
   })
   ```

---

## 4. Setting Up Tailwind CSS, TypeScript, and Shadcn CLI from Scratch

If you ever need to recreate or bootstrap a new project with this structure, follow these instructions:

### A. TypeScript Initialization
If TypeScript is not installed, run:
```bash
npm install -D typescript @types/node @types/react @types/react-dom
```
Generate `tsconfig.json`:
```bash
npx tsc --init
```

### B. Tailwind CSS Setup (Tailwind v4)
Install Tailwind CSS and the Vite plugin:
```bash
npm install tailwindcss @tailwindcss/vite
```
Configure Tailwind in `vite.config.ts`:
```typescript
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
})
```
Include Tailwind directive in `src/index.css`:
```css
@import "tailwindcss";
```

### C. Shadcn CLI Setup
Initialize shadcn configuration in the project:
```bash
npx shadcn@latest init
```
During the prompt, select:
- **Style**: Default
- **Base Color**: Neutral
- **CSS Variables**: Yes
- **Tailwind Config Path**: (Press Enter for CSS-based v4 settings, or input path)
- **Import Alias**: `@/*`
