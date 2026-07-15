# Linear Design System (via VoltAgent/awesome-design-md)

A highly polished, modern design system inspired by Linear, Vercel, and Stripe. It combines dark/light-ambient surfaces, sleek glowing borders, premium typography, and clean micro-interactions to deliver a production-ready developer experience.

## 1. Visual Theme & Palette

The design utilizes a sophisticated dark/light adaptive color system with electric indigo and deep violet accents.

| Element | Light Mode | Dark Mode | Styling Details |
| :--- | :--- | :--- | :--- |
| **Canvas Background** | `#F8FAFC` (slate-50) | `#09090B` (zinc-950) | Clean, ultra-ambient surfaces |
| **Card / Panel** | `#FFFFFF` (white) | `#18181B` (zinc-900) | Rounded corners, subtle border line |
| **Primary Accent** | `#4F46E5` (indigo-600) | `#6366F1` (indigo-500) | Used for branding, actions, and highlights |
| **Border lines** | `#E2E8F0` (slate-200) | `#27272A` (zinc-800) | Sleek, thin lines (1px) for panel structure |
| **Faded Text** | `#64748B` (slate-500) | `#A1A1AA` (zinc-400) | Clear visual hierarchy for secondary text |

---

## 2. Typography Pairings

We establish visual rhythm using highly legible, distinctive font selections:

- **Display & Headings**: `Space Grotesk` or `Outfit` paired with `Inter` (sans-serif)
  - Styled with: `font-display font-bold tracking-tight text-slate-900 dark:text-zinc-100`
- **Body Text**: `Inter` (sans-serif)
  - Styled with: `font-sans text-slate-600 dark:text-zinc-300 leading-relaxed`
- **Status & Metadata**: `JetBrains Mono` or `Fira Code` (monospace)
  - Styled with: `font-mono text-xs uppercase tracking-wider text-indigo-500 dark:text-indigo-400`

---

## 3. UI Component Specifications

### A. Ambient Glass Cards
All cards must use rounded corners with thin, crisp borders and responsive hover transitions.
```html
<div class="bg-white/80 backdrop-blur-md rounded-2xl border border-slate-200/80 hover:border-indigo-500/30 shadow-sm transition-all dark:bg-zinc-900/80 dark:border-zinc-800/80 dark:hover:border-indigo-400/30">
  <!-- Content -->
</div>
```

### B. Action Buttons
Buttons feature crisp shadow-glows and active scale changes.
```html
<button class="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] text-white text-xs font-bold rounded-xl shadow-md shadow-indigo-600/10 hover:shadow-indigo-600/20 transition-all">
  Action Text
</button>
```

### C. Category Pills & Status Badges
Pills should have explicit padding, borders, and a monospace tag style.
```html
<span class="font-mono text-[10px] uppercase font-semibold tracking-wider px-2.5 py-0.5 bg-indigo-50 text-indigo-600 border border-indigo-100 rounded-lg dark:bg-indigo-950/40 dark:text-indigo-400 dark:border-indigo-900/30">
  Badge Name
</span>
```

---

## 4. Rich Markdown Rendering (GFM)

Detailed text descriptions are rendered dynamically with full GFM support (tables, lists, inline code blocks).

- **Tables**: Clean horizontal lines, bold header backgrounds, responsive scroll container.
- **Lists**: Styled with matching bullet markers (`list-disc` or `list-decimal`) and consistent line spacing.
- **Code Blocks**: Clean, contrasting monospace panels with copy indicators.
