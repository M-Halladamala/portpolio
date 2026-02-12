# Portfolio Project Structure

## 📁 Complete File Organization

```
portfolio/
│
├── 📄 Configuration Files
│   ├── package.json              # Dependencies and scripts
│   ├── vite.config.js            # Vite configuration
│   ├── tailwind.config.js        # Tailwind CSS configuration
│   ├── postcss.config.js         # PostCSS configuration
│   ├── index.html                # HTML entry point
│   ├── .gitignore                # Git ignore rules
│   ├── README.md                 # Project documentation
│   └── PROJECT_STRUCTURE.md      # This file
│
├── 📁 public/
│   └── favicon.svg               # Website favicon
│
└── 📁 src/
    │
    ├── 📁 assets/
    │   ├── images/               # Project images
    │   ├── icons/                # Custom icons
    │   └── resume.pdf            # Your resume
    │
    ├── 📁 components/            # Reusable components
    │   ├── Navbar.jsx            # Navigation bar with mobile menu
    │   ├── Footer.jsx            # Footer with social links
    │   ├── Hero.jsx              # Hero section with CTA
    │   ├── SectionTitle.jsx      # Reusable section title
    │   ├── ProjectCard.jsx       # Project showcase card
    │   ├── SkillCard.jsx         # Skill progress card
    │   ├── TimelineItem.jsx      # Timeline item for experience
    │   └── ThemeToggle.jsx       # Dark/light mode toggle
    │
    ├── 📁 pages/                 # Page components
    │   ├── Home.jsx              # Home page with hero and previews
    │   ├── About.jsx             # About page with bio and education
    │   ├── Projects.jsx          # Projects showcase with filters
    │   ├── Skills.jsx            # Skills by category
    │   ├── Experience.jsx        # Timeline of experience
    │   └── Contact.jsx           # Contact form and info
    │
    ├── 📁 data/                  # Static data
    │   ├── projects.js           # Projects data
    │   ├── skills.js             # Skills by category
    │   └── experience.js         # Experience timeline data
    │
    ├── 📁 hooks/                 # Custom React hooks
    │   └── useTheme.js           # Theme management hook
    │
    ├── 📁 layouts/               # Layout components
    │   └── MainLayout.jsx        # Main layout wrapper
    │
    ├── App.jsx                   # Main app component with routing
    ├── main.jsx                  # React entry point
    └── index.css                 # Global styles and animations
```

## 🎯 Component Descriptions

### Components (`src/components/`)

| Component | Purpose |
|-----------|---------|
| **Navbar** | Fixed navigation with mobile menu, theme toggle, and links |
| **Footer** | Footer with quick links, social media, and scroll-to-top |
| **Hero** | Large hero section with intro, CTA buttons, and social links |
| **SectionTitle** | Reusable animated section heading with subtitle |
| **ProjectCard** | Card component displaying project with image, tech, and links |
| **SkillCard** | Skill card with animated progress bar |
| **TimelineItem** | Timeline item for experience/education/certification |
| **ThemeToggle** | Button to toggle between dark and light mode |

### Pages (`src/pages/`)

| Page | Features |
|------|----------|
| **Home** | Hero, about preview, featured projects, skills preview, CTA |
| **About** | Bio, career objective, education, tech stack summary |
| **Projects** | Grid of projects with filtering by technology |
| **Skills** | Skills organized by category with progress bars |
| **Experience** | Animated timeline of work, education, and certifications |
| **Contact** | Contact form, contact info, and social links |

### Data Files (`src/data/`)

| File | Contains |
|------|----------|
| **projects.js** | Array of project objects with details |
| **skills.js** | Skills organized by category (frontend, backend, etc.) |
| **experience.js** | Timeline items for work, education, and certifications |

## 🎨 Design System

### Colors
- **Primary**: `#6366f1` (Indigo)
- **Secondary**: `#ec4899` (Pink)
- **Dark**: `#0f172a` (Slate)
- **Light**: `#f8fafc` (Slate)

### Effects
- **Glassmorphism**: Semi-transparent cards with backdrop blur
- **Gradients**: Primary to secondary color gradients
- **Animations**: Smooth transitions and Framer Motion effects

### Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🚀 Getting Started

### Installation
```bash
cd portfolio
npm install
npm run dev
```

### Build
```bash
npm run build
```

### Customization Steps

1. **Update Personal Info**
   - Edit `src/data/projects.js` - Add your projects
   - Edit `src/data/skills.js` - Update your skills
   - Edit `src/data/experience.js` - Add your experience

2. **Update Content**
   - Edit `src/components/Hero.jsx` - Change name and title
   - Edit `src/pages/About.jsx` - Update bio
   - Edit `src/pages/Contact.jsx` - Update contact info

3. **Add Resume**
   - Place PDF in `public/resume.pdf`

4. **Customize Colors**
   - Edit `tailwind.config.js` - Change primary/secondary colors

5. **Setup EmailJS** (Optional)
   - Sign up at emailjs.com
   - Update credentials in `src/pages/Contact.jsx`

## 📦 Dependencies

### Core
- `react` - UI library
- `react-dom` - React DOM rendering
- `react-router-dom` - Client-side routing

### Styling & Animation
- `tailwindcss` - Utility-first CSS
- `framer-motion` - Animation library
- `react-icons` - Icon library

### Build Tools
- `vite` - Build tool
- `@vitejs/plugin-react` - React plugin for Vite
- `postcss` - CSS processing
- `autoprefixer` - CSS vendor prefixes

### Optional
- `emailjs-com` - Email service (for contact form)

## ✨ Features Implemented

✅ Fully responsive design
✅ Dark/Light mode toggle
✅ Smooth animations
✅ Glassmorphism effects
✅ Gradient accents
✅ Accessible (ARIA labels)
✅ SEO friendly
✅ Fast performance
✅ Mobile-first approach
✅ Contact form ready
✅ Project filtering
✅ Timeline component
✅ Skill progress bars
✅ Social media integration

## 🔧 Customization Guide

### Adding a New Project
Edit `src/data/projects.js`:
```javascript
{
  id: 7,
  title: "Your Project",
  description: "Project description",
  image: "image-url",
  tech: ["React", "Node.js"],
  github: "github-url",
  live: "live-url",
}
```

### Adding a New Skill
Edit `src/data/skills.js`:
```javascript
frontend: [
  { name: "Your Skill", level: 85 },
]
```

### Changing Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: '#your-color',
  secondary: '#your-color',
}
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion)
- [React Router](https://reactrouter.com)

---

**Ready to customize? Start by editing the data files and updating your personal information!**
