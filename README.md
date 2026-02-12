# Developer Portfolio

A modern, professional, production-ready developer portfolio website built with React, Vite, Tailwind CSS, and Framer Motion.

## Features

✨ **Modern Design**
- Clean and minimalist UI
- Glassmorphism effects
- Gradient accents
- Smooth animations and transitions

📱 **Fully Responsive**
- Mobile-first design
- Tablet and desktop optimized
- Touch-friendly interactions

🌓 **Dark/Light Mode**
- System preference detection
- Persistent theme storage
- Smooth transitions

♿ **Accessible**
- ARIA labels and semantic HTML
- Keyboard navigation support
- Focus management
- Screen reader friendly

🚀 **Performance**
- Optimized with Vite
- Code splitting
- Lazy loading
- Fast load times

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **React Router DOM** - Routing
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Icons** - Icon library
- **EmailJS** - Contact form (ready to integrate)

## Project Structure

```
portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   ├── images/
│   │   ├── icons/
│   │   └── resume.pdf
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── SectionTitle.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── SkillCard.jsx
│   │   ├── TimelineItem.jsx
│   │   └── ThemeToggle.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   ├── Experience.jsx
│   │   └── Contact.jsx
│   ├── data/
│   │   ├── projects.js
│   │   ├── skills.js
│   │   └── experience.js
│   ├── hooks/
│   │   └── useTheme.js
│   ├── layouts/
│   │   └── MainLayout.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. Navigate to the portfolio directory:
```bash
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The portfolio will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The optimized build will be in the `dist` folder.

## Customization

### Update Personal Information

Edit the data files to customize your portfolio:

- **`src/data/projects.js`** - Add your projects
- **`src/data/skills.js`** - Update your skills
- **`src/data/experience.js`** - Add your experience

### Update Content

- **Hero Section** - Edit `src/components/Hero.jsx`
- **About Page** - Edit `src/pages/About.jsx`
- **Contact Info** - Edit `src/pages/Contact.jsx`

### Customize Colors

Edit `tailwind.config.js` to change the color scheme:

```javascript
colors: {
  primary: '#6366f1',    // Change primary color
  secondary: '#ec4899',  // Change secondary color
}
```

### Add Your Resume

Place your resume PDF in `public/resume.pdf`

### EmailJS Integration

To enable the contact form:

1. Sign up at [EmailJS](https://www.emailjs.com/)
2. Get your Service ID, Template ID, and Public Key
3. Update `src/pages/Contact.jsx` with your credentials:

```javascript
import emailjs from 'emailjs-com';

// Initialize EmailJS
emailjs.init('YOUR_PUBLIC_KEY');

// In handleSubmit function:
emailjs.send('SERVICE_ID', 'TEMPLATE_ID', formData)
```

## Pages

### Home
- Hero section with introduction
- About preview
- Featured projects
- Skills overview
- Call-to-action

### About
- Professional bio
- Career objective
- Education
- Tech stack summary

### Projects
- Project showcase grid
- Filter by technology
- Project details and links
- Live demo and GitHub links

### Skills
- Skills organized by category
- Progress bars
- Proficiency levels
- Summary statistics

### Experience
- Animated timeline
- Work experience
- Education
- Certifications

### Contact
- Contact form
- Contact information
- Social media links
- Location and phone

## Performance Optimization

- Images are optimized and lazy-loaded
- CSS is minified and purged
- JavaScript is code-split
- Smooth scroll behavior
- Efficient animations with Framer Motion

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.

## Support

For questions or issues, feel free to reach out through the contact form or social media links.

---

Built with ❤️ using React and Tailwind CSS
