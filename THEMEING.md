# Threatix Cyberpunk Theme Documentation

## 🌐 Theme Overview

Threatix features a vibrant cyberpunk/cybersecurity-inspired visual design with:
- **Neon cyan, purple, pink, and blue** color palettes
- **Glowing effects** and shadow layers
- **Grid backgrounds** for that digital feel
- **Smooth animations** and transitions
- **Gradient text** for headings
- **OKLch color system** for optimal color quality

## 🎨 Color Palette

### Primary Colors
- **Cyan**: `#00ffff` - Primary accent, glowing effects
- **Purple**: `#a500ff` - Secondary accent
- **Pink**: `#ff00ff` - Danger/Alert states
- **Blue**: `#0080ff` - Information states
- **Green**: `#00ff80` - Success states

### Dark Background
- Base: `rgba(15, 23, 42, 0.95)` - Deep dark blue
- Cards: `rgba(0, 0, 0, 0.4)` - Semi-transparent black
- Overlays: Various transparency levels of cyan/purple

## ✨ Effects Used

### Glow Effects
- `.glow-cyan` - Cyan neon glow
- `.glow-purple` - Purple neon glow
- `.drop-shadow-glow` - Cyan drop shadow
- `.drop-shadow-glow-strong` - Stronger glowing effect
- `.neon-text` - Text with glow shadow

### Animations
- `.animate-float` - Floating animation
- `.animate-float-delayed` - Delayed floating
- `.animate-pulse-glow` - Pulsing glow effect
- `.animate-fade-in` - Fade in animation
- `.animate-fade-in-up` - Fade in with upward movement
- `.animation-delay-200/400/600` - Animation delays

### Backgrounds
- `.cyber-grid` - Grid pattern background
- `.text-gradient-cyber` - Cyan to pink gradient text
- `.bg-gradient-cyber` - Cyan to pink gradient background

## 📄 CSS Variables

### OKLch Color Space Variables
Custom properties are defined in `:root` for optimal color management:

```css
--primary: 0.6 0.25 280;      /* Purple-ish Primary */
--secondary: 0.5 0.3 320;     /* Blue Secondary */
--accent: 0.7 0.35 290;       /* Bright Accent */
--chart-*: Various colors for data visualization
```

## 🖼️ Component Styling

### Card Components
All cards use:
- Semi-transparent dark background
- Colored borders (1px)
- Glow box-shadow effect
- Backdrop blur for depth
- Hover state with enhanced glow

Example:
```tsx
style={{
  borderColor: 'rgba(0, 255, 255, 0.3)',
  background: 'rgba(0, 0, 0, 0.4)',
  boxShadow: '0 0 20px rgba(0, 255, 255, 0.1), inset 0 0 20px rgba(0, 255, 255, 0.05)',
}}
```

### Text Styling
- Headers: `.text-gradient-cyber` with `.neon-text` for maximum drama
- Body text: `.text-purple-300` or `.text-purple-300/70` for hierarchy
- Icons: Colored to match sections with drop-shadow-glow

## 🎯 Pages Styled

| Page | Color Theme | Key Elements |
|------|------------|--------------|
| Home/Hero | Cyan → Purple | Large gradients, floating orbs |
| Scanner | Cyan → Blue | Upload area highlight, progress bars |
| Analytics | Multi-color | Stat cards, charts with vibrant bars |
| Models | Purple → Blue | Algorithm cards, metrics display |
| About | Pink → Cyan | Malware types, information cards |
| Contact | Cyan glow | Form, contact info cards |

## 🚀 How to Extend

### Adding New Themed Components
1. Use inline `style={{}}` for dynamic colors
2. Reference color hex values: `#00ffff`, `#a500ff`, etc.
3. Apply glow effects: `boxShadow: '0 0 20px ${color}20, inset 0 0 20px ${color}10'`
4. Use animation delays: `animationDelay: \`${index * 100}ms\``

### Adding New Colors
1. Update tailwind.config.js color definitions
2. Add corresponding OKLch values in index.css
3. Use the new colors in components

## 📱 Mobile Responsiveness

All animations and effects are optimized for:
- Desktop (1920px+) - Full effects
- Tablet (768px+) - Medium effects
- Mobile (320px+) - Simplified animations

## 🎬 Animation Performance

- Animations use `transform` and `opacity` for GPU acceleration
- Hover states use `transition-all duration-300`
- Large animations have appropriate delays for sequencing

## 🔧 Configuration Files

### tailwind.config.js
Contains:
- Color extensions
- Animation definitions
- Plugin configurations (typography, container-queries)

### index.css
Contains:
- Tailwind directives
- CSS variable definitions (OKLch)
- Custom animation keyframes
- Utility classes

### vite.config.ts
Path aliases configured:
- `@` → project root (for component imports)

## 📊 Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- CSS Grid, Flexbox support required
- CSS custom properties (variables) required
- Backdrop-filter support for blur effects

## 🎨 Design Philosophy

The cyberpunk theme represents:
- **Security**: Fortress-like shields and glowing protection
- **Advanced Technology**: Futuristic neon aesthetics
- **Real-time Detection**: Dynamic animations showing constant monitoring
- **Professional**: Dark background reduces eye strain, maintains focus
- **Trustworthy**: Consistent color usage and clear information hierarchy
