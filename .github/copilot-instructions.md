# Uvanthika Portfolio - Development Guidelines

## Project Overview
A modern, premium personal portfolio website for Uvanthika, an MCA student at CEG, Anna University, built with React, Vite, Tailwind CSS, and Framer Motion.

## Tech Stack
- React 18.2.0
- Vite 4.4.9
- Tailwind CSS 3.3.3
- Framer Motion 10.16.4
- React Icons 4.11.0
- React Scroll 1.8.10
- GSAP 3.12.2

## Project Structure

```
src/
├── components/          # All React components
├── App.jsx             # Main application component
├── main.jsx            # Entry point
└── index.css           # Global styles

Configuration:
├── vite.config.js      # Vite configuration
├── tailwind.config.js  # Tailwind customization
├── postcss.config.js   # PostCSS setup
└── package.json        # Dependencies
```

## Design System

### Color Palette
- **Primary**: Deep Red (#C1121F)
- **Secondary**: Crimson (#D62828)
- **Background**: White & Soft Gray (#F5F5F5)
- **Text**: Dark Gray (#2A2A2A)
- **Accent**: Warm Orange (#FF6B35)

### Typography
- **Headings**: Poppins Bold
- **Body**: Poppins Regular
- **Alternative**: Sora, Outfit, Inter

### Components
- Navbar with sticky navigation
- Hero section with animations
- About section
- Skills cards with categories
- Projects showcase (2 featured)
- Certificates gallery
- GitHub stats
- Resume preview
- Contact form
- Footer with links

## Development Commands

```bash
# Development
npm run dev           # Start dev server (http://localhost:5173)

# Build
npm run build         # Production build
npm run preview       # Preview production build

# Other
npm run lint          # Lint code (when configured)
```

## Key Features

1. **Responsive Design**
   - Mobile-first approach
   - Breakpoints: 768px (tablet), 1024px (desktop)
   - Hamburger menu for mobile

2. **Animations**
   - Framer Motion for smooth transitions
   - Floating elements
   - Scroll animations
   - Hover effects
   - Loading screen

3. **Glassmorphism**
   - Frosted glass effect on cards
   - Semi-transparent backgrounds
   - Blur filters

4. **Performance**
   - Lazy loading
   - Optimized images
   - Code splitting
   - Fast dev server

## Customization Guide

### Adding Your Information
1. **Hero Section** (`src/components/Hero.jsx`)
   - Update introduction text
   - Replace profile image placeholder
   - Update social media links

2. **About Section** (`src/components/About.jsx`)
   - Customize bio
   - Update interests
   - Modify career goals

3. **Projects** (`src/components/Projects.jsx`)
   - Add project details
   - Link to GitHub repos
   - Add live demos

4. **Contact** (`src/components/Contact.jsx`)
   - Update email
   - Add GitHub/LinkedIn profiles
   - Set up email service

### Colors & Styling
Edit `tailwind.config.js` to customize:
- Color palette
- Font families
- Animation timings
- Breakpoints

### Fonts
Update Google Fonts import in `index.html` for custom typography

## Best Practices

1. **Component Structure**
   - Keep components small and focused
   - Use proper props and state management
   - Implement Framer Motion for animations

2. **Styling**
   - Use Tailwind classes
   - Maintain consistent spacing
   - Follow color scheme

3. **Performance**
   - Optimize images
   - Use lazy loading
   - Minimize bundle size

4. **Accessibility**
   - Semantic HTML
   - ARIA labels where needed
   - Keyboard navigation support

## Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Connect repository
3. Auto-deploy on push

### GitHub Pages
1. Update vite.config.js base path
2. Run `npm run build`
3. Deploy dist folder

### Other Platforms
- Netlify
- Railway
- Render

## File Size Goals
- Main bundle: < 200KB
- Images: < 100KB each
- Overall: < 500KB gzipped

## Browser Support
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers

## Common Tasks

### Add New Section
1. Create new component in `src/components/`
2. Import in `App.jsx`
3. Add to navigation in `Navbar.jsx`
4. Style with Tailwind CSS
5. Add animations with Framer Motion

### Update Colors
1. Edit color values in `tailwind.config.js`
2. Update CSS variables if needed
3. Test across all components

### Optimize Performance
1. Use React DevTools Profiler
2. Lazy load heavy components
3. Optimize images
4. Remove unused CSS

## Resources
- [React Docs](https://react.dev)
- [Vite Docs](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion)
- [React Icons](https://react-icons.github.io/react-icons)

## Support & Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5173
# Windows: taskkill /F /PID <PID>
# Mac/Linux: lsof -ti:5173 | xargs kill -9
```

### Tailwind Not Working
1. Clear cache: `rm -rf node_modules/.cache`
2. Rebuild: `npm run build`
3. Check `tailwind.config.js` content paths

### Animations Not Smooth
1. Check browser performance
2. Reduce animation complexity
3. Use `will-change` CSS property

## Maintenance

- Keep dependencies updated
- Review and optimize code regularly
- Monitor bundle size
- Test on multiple devices
- Update content regularly

## Version History
- v1.0.0 - Initial portfolio launch

---

**Last Updated**: 2026-07-12
**Maintainer**: Uvanthika
