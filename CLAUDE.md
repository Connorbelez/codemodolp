# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 15 marketing and documentation website for CodeModo, built with the App Router, React 19, TypeScript, and Tailwind CSS v4. The site features a blog system powered by MDX, dark mode theming, and custom UI components.

## Development Commands

### Core Commands
- `npm run dev` - Start development server on port 3000
- `npm run dev:turbopack` - Start development server with Turbopack (experimental, faster)
- `npm run build` - Build for production (required before deployment)
- `npm start` - Start production server (must run `build` first)
- `npm run lint` - Run Next.js ESLint checks

### Common Development Workflow
```bash
npm run dev              # Start dev server
npm run lint             # Check for linting issues
npm run build            # Verify production build works
```

## Architecture & Code Structure

### Next.js App Router Structure
- **`app/`** - App Router pages and layouts
  - `page.tsx` - Homepage
  - `layout.tsx` - Root layout with theme provider and navigation
  - `globals.css` - Tailwind CSS configuration and theme variables
  - Route folders: `blog/`, `about/`, `pricing/`, `contact/`, `careers/`, `playground/`, `sign-in/`, `sign-up/`

### Component Organization
- **`components/`** - React components organized by feature
  - `ui/` - Base UI components (input, label, textarea)
  - Feature components: `navbar.tsx`, `footer.tsx`, `hero.tsx`, `pricing.tsx`, `faqs.tsx`, etc.
  - `how-it-works/` - Multi-file feature section

### Data & Content
- **`data/`** - MDX blog posts with frontmatter
  - Blog posts are loaded via `lib/blogs.ts` utilities
  - Frontmatter structure: `{ title, description, date, image, authorName?, authorSrc? }`

### Utilities & Configuration
- **`lib/`**
  - `blogs.ts` - MDX blog loading utilities (`getSingleBlog`, `getBlogs`, `getBlogFrontMatterBySlug`)
  - `utils.ts` - General utilities (likely includes `cn()` for classnames)
  - `seo.ts` - SEO/metadata utilities

- **`context/`** - React context providers
  - `theme-provider.tsx` - Dark mode theme provider (next-themes)

- **`hooks/`** - Custom React hooks
- **`icons/`** - Custom icon components
- **`constants/`** - Application constants

## Key Technologies

### Tailwind CSS v4
This project uses **Tailwind CSS v4** (the new major version), which has different configuration:
- Configuration is in `app/globals.css` via `@theme` directive (NOT tailwind.config.js)
- Uses `@import "tailwindcss"` instead of separate base/components/utilities
- PostCSS plugin: `@tailwindcss/postcss`
- Custom theme variables defined in CSS custom properties (`--font-primary`, `--color-*`, etc.)

### TypeScript Configuration
- Strict mode enabled
- Path alias: `@/*` maps to `./*` (root directory)
- Target: ES2017
- Module resolution: bundler

### Styling Patterns
- Custom theme colors: charcoal (dark grays), gray (light grays), neutral
- Custom fonts: Inter Display (primary), DM Mono (monospace)
- Dark mode: Uses class-based strategy via `next-themes`
- Prettier with `prettier-plugin-tailwindcss` for automatic class sorting

### MDX Blog System
Blog posts are stored as MDX files in `data/` directory:
- Use `compileMDX` from `next-mdx-remote/rsc` for rendering
- Frontmatter parsed automatically
- Dynamic routes at `app/blog/[slug]/page.tsx`

## Important Patterns

### Adding New Blog Posts
1. Create `.mdx` file in `data/` directory
2. Include frontmatter with required fields: `title`, `description`, `date`, `image`
3. Blog will automatically appear in listing (fetched by `getBlogs()`)

### Adding New Pages
1. Create folder in `app/` directory (e.g., `app/new-page/`)
2. Add `page.tsx` with default export
3. Add to navigation in `components/navbar.tsx`

### Component Development
- Use TypeScript for all components
- Import UI components from `@/components/ui/`
- Use path alias `@/*` for imports from root
- Follow existing component patterns (see `components/hero.tsx` for reference)

### Theme Development
- Add theme colors/variables to `app/globals.css` under `@theme`
- Use Tailwind's dark mode variant: `dark:bg-black`
- Theme provider is already configured in `app/layout.tsx`

## Build & Deployment

### Production Build Process
```bash
npm run build    # Creates optimized production build
npm start        # Runs production server locally
```

### Build Output
- Static and dynamic pages are optimized by Next.js
- Check build output for route types (Static/Dynamic/ISR)
- MDX blog posts are dynamically generated

## Environment Variables

Create `.env.local` based on `.env.sample`:
- `NEXT_PUBLIC_WEBSITE_URL` - Public website URL for SEO/metadata

## Common Tasks

### Adding a New UI Component
1. Create file in `components/ui/` or `components/`
2. Export as named or default export
3. Use TypeScript interface for props
4. Import using `@/components/...` alias

### Modifying Theme Colors
1. Edit `app/globals.css`
2. Add/modify colors under `@theme` section
3. Use in components with Tailwind classes: `bg-charcoal-900`

### Testing Blog Features
1. Start dev server: `npm run dev`
2. Navigate to `/blog` to see listing
3. Click post to view `app/blog/[slug]/page.tsx` rendering
4. Check MDX rendering and frontmatter display

## Notes

- This project uses **React 19** and **Next.js 15** (latest versions)
- Tailwind CSS v4 configuration is different from v3 (no config.js file)
- App Router (not Pages Router) - use Server Components by default
- TypeScript strict mode is enabled - type all props and functions
