# Uvanthika - Personal Portfolio Website

A modern, premium, fully responsive personal portfolio website built with React, Vite, and Tailwind CSS.

## 🎨 Features

- **Modern Design**: Minimal, elegant, premium aesthetic inspired by Apple, Linear, Framer, and Stripe
- **Fully Responsive**: Works perfectly on desktop, laptop, tablet, and mobile devices
- **Smooth Animations**: Powered by Framer Motion for elegant transitions and interactions
- **Interactive Components**: Engaging animations and hover effects throughout
- **Glassmorphism Effects**: Modern frosted glass design elements
- **Color Palette**: Deep red (#C1121F) and crimson (#D62828) primary colors
- **Section Highlighting**: 
  - Hero Section with animated gradient background
  - About Me section
  - Skills organized by category
  - Featured Projects showcase
  - Certificates section
  - GitHub Statistics
  - Resume preview and download
  - Contact form with validation
  - Footer with social links

## 🛠️ Tech Stack

- **React.js** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Icons** - Icon library
- **React Scroll** - Smooth scrolling
- **GSAP** - Advanced animations (optional)

## 📦 Installation

1. **Clone or download** this project

2. **Install dependencies**:
```bash
npm install
```

3. **Start development server**:
```bash
npm run dev
```

4. **Build for production**:
```bash
npm run build
```

5. **Preview production build**:
```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx           # Navigation bar with smooth scroll
│   ├── Hero.jsx             # Hero section with intro
│   ├── About.jsx            # About me section
│   ├── Skills.jsx           # Skills organized by category
│   ├── Projects.jsx         # Featured projects showcase
│   ├── Certificates.jsx     # Certificates section
│   ├── GitHubStats.jsx      # GitHub statistics
│   ├── Resume.jsx           # Resume section
│   ├── Contact.jsx          # Contact form
│   ├── Footer.jsx           # Footer with links
│   ├── ScrollProgress.jsx   # Scroll progress indicator
│   └── LoadingScreen.jsx    # Loading animation
├── App.jsx                  # Main app component
├── main.jsx                 # Entry point
└── index.css               # Global styles

Configuration Files:
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── postcss.config.js       # PostCSS configuration
├── package.json            # Dependencies and scripts
└── index.html              # HTML template
```

## 🎯 Sections

### Hero Section
- Introduction with animated text
- Call-to-action buttons
- Social media links
- Floating profile image animation
- Animated background with particles

### About Me
- Personal introduction
- Education, interests, and career goals
- Statistics cards
- Premium glassmorphism styling

### Skills
- 5 skill categories with icons
- Animated skill cards
- Additional skills section
- Hover effects and glow animations

### Projects
- 2 featured projects
- Project descriptions and technologies
- GitHub and demo buttons
- Responsive grid layout

### Certificates
- Certificate card templates
- Placeholder for certificate images
- View certificate buttons
- Placeholder styling

### GitHub Stats
- Total repositories
- Contributions counter
- Followers count
- Stars total
- Top programming languages
- GitHub streak tracker

### Resume
- Resume preview area
- Download and view buttons
- Resume highlights
- Important tips section

### Contact
- Contact information cards
- Contact form with validation
- Social media links
- Email integration ready

### Footer
- Quick navigation links
- Social media links
- Back to top button
- Copyright information

## 🎨 Customization

### Update Personal Information
1. Edit content in each component
2. Update social media links
3. Add your actual image to Hero section
4. Update contact information

### Modify Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  'primary-red': '#C1121F',
  'crimson': '#D62828',
  // ... more colors
}
```

### Change Fonts
Update Google Fonts import in `index.html` and `tailwind.config.js`

### Add Real Data
- Replace placeholder content with your actual projects
- Add certificate images and links
- Connect to GitHub API for real stats
- Integrate with email service for contact form

## 🚀 Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Connect repository to Vercel
3. Deploy with one click

### GitHub Pages
1. Update `vite.config.js` with base path
2. Run `npm run build`
3. Deploy `dist` folder

## 📱 Responsiveness

The site is fully responsive with breakpoints for:
- Mobile: 320px+
- Tablet: 768px+
- Desktop: 1024px+
- Large Desktop: 1280px+

## ⚡ Performance

- Lazy loading of images
- Optimized animations
- Code splitting with Vite
- Fast development server
- Production-ready build

## 📝 Notes

- Replace placeholder content with real information
- Add actual project images and links
- Implement email functionality for contact form
- Connect real GitHub data and statistics
- Customize animations to your preference
- Update social media links

## 🔧 Future Enhancements

- Dark mode toggle
- Multi-language support
- Blog section
- Case studies for projects
- Testimonials section
- Real-time GitHub integration
- Email notifications

## 📄 License

This portfolio template is free to use and modify for personal use.

## 👨‍💻 Author

**Uvanthika** - MCA Student at CEG, Anna University

---

Built with ❤️ using React, Vite, and Tailwind CSS
