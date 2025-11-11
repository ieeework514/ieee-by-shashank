# IEEE RGIPT Student Branch Website

A modern React website for the IEEE Student Branch at Rajiv Gandhi Institute Of Petroleum Technology.

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn or pnpm

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Install shadcn/ui (if not already done):**
   ```bash
   npx shadcn-ui@latest init
   ```
   
   When prompted:
   - Style: Default
   - Base color: Slate
   - CSS variables: Yes
   - Use TypeScript: Yes

3. **Install Tailwind CSS animate plugin:**
   ```bash
   npm install -D tailwindcss-animate
   ```

### Development

Run the development server:
```bash
npm run dev
```

### Build

Build for production:
```bash
npm run build
```

### Preview

Preview production build:
```bash
npm run preview
```

## Project Structure

```
├── src/
│   ├── components/
│   │   └── ui/          # shadcn/ui components
│   ├── lib/
│   │   └── utils.ts     # Utility functions
│   ├── App.tsx
│   └── main.tsx
├── components.json      # shadcn/ui configuration
├── tailwind.config.js
└── package.json
```

## Important Notes

- Components are stored in `src/components/ui/` as per shadcn/ui conventions
- The `@/` alias is configured for imports
- Tailwind CSS is configured with CSS variables for theming
- TypeScript is enabled with strict mode







# IEEE_CHANGED
