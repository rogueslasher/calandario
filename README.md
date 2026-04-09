# 🗓️ Calendario — Interactive Wall Calendar Component

A beautifully designed, fully interactive wall calendar component built with **Next.js 15**, **React 19**, and **vanilla CSS**. Inspired by physical wall calendars, this component features a premium dark/light theme, date range selection, integrated notes with localStorage persistence, and page-flip animations.

![Calendario Preview](./public/images/april.png)

## ✨ Features

### Core Features
- **🖼️ Wall Calendar Aesthetic** — Spiral binding, hero imagery per month, and a clean date grid that emulates a real wall calendar
- **📅 Day Range Selector** — Click to select start/end dates with visual states for start (indigo), end (pink), and in-between (highlighted range), plus hover preview
- **📝 Integrated Notes** — Add, view, and delete notes tied to selected date ranges. Notes persist via `localStorage`
- **📱 Fully Responsive** — Desktop: side-by-side layout; Mobile: gracefully stacked, touch-friendly

### Creative Extras
- **🔄 Page Flip Animation** — Smooth 3D flip animation when navigating between months
- **🌓 Dark / Light Theme** — Toggle with smooth transitions. Theme preference saved to `localStorage`
- **🎊 Holiday Markers** — Emoji indicators on notable holidays (New Year, Christmas, Halloween, etc.)
- **⌨️ Keyboard Shortcuts** — `←`/`→` for month navigation, `T` for today, `Esc` to clear selection
- **🎨 Unique Monthly Images** — Each month features its own curated hero image
- **💡 Color-coded Notes** — Each note gets a random accent color bar for visual distinction
- **✨ Micro-animations** — Hover effects, slide-in notes, button springs, and scale transitions

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 15** | React framework with App Router |
| **React 19** | UI rendering & state management |
| **TypeScript** | Type safety |
| **Vanilla CSS** | Full design system with CSS custom properties |
| **localStorage** | Client-side persistence for notes & theme |

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd calendario

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── WallCalendar.tsx    # Main composition component
│   │   ├── CalendarHero.tsx    # Hero image with flip animation
│   │   ├── CalendarGrid.tsx    # Date grid with selection logic
│   │   ├── CalendarNav.tsx     # Navigation bar
│   │   ├── CalendarLegend.tsx  # Color legend & keyboard hints
│   │   ├── NotesPanel.tsx      # Notes sidebar
│   │   └── SpiralBinding.tsx   # Decorative spiral holes
│   ├── hooks/
│   │   └── useCalendar.ts      # Custom hook for all calendar state
│   ├── utils/
│   │   └── calendar.ts         # Date utilities, holidays, constants
│   ├── globals.css              # Complete design system
│   ├── layout.tsx               # Root layout with SEO metadata
│   └── page.tsx                 # Main page with theme toggle
public/
└── images/                      # Monthly hero images
```

## 🎨 Design Decisions

1. **Component Architecture** — Each UI piece is a focused, reusable component. State is centralized in a custom `useCalendar` hook to keep components purely presentational.

2. **CSS Custom Properties** — The entire design system uses CSS variables, making theme switching instantaneous without re-renders. Dark and light themes are defined via `[data-theme]` selectors.

3. **No External UI Libraries** — Everything is built from scratch with vanilla CSS to demonstrate full control over styling, animations, and responsive behavior.

4. **localStorage for Persistence** — Notes and theme preferences persist across sessions without any backend. Notes are scoped per month/year.

5. **Accessibility** — All interactive elements have proper `aria-label` attributes, keyboard navigation support, and sufficient color contrast in both themes.

## 📦 Deployment

This project is ready for deployment on **Vercel**:

```bash
npm run build
# Deploy via Vercel CLI or connect your GitHub repo
```

## 📄 License

MIT
