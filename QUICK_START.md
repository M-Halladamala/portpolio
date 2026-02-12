# Quick Start Guide

## 🚀 Get Your Portfolio Running in 5 Minutes

### Step 1: Install Dependencies
```bash
cd portfolio
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```
Your portfolio will open at `http://localhost:3000`

### Step 3: Customize Your Information

#### Update Your Name & Title
Edit `src/components/Hero.jsx`:
```javascript
<h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
  Hi, I'm <span className="gradient-text">Your Name</span>
</h1>
```

#### Add Your Projects
Edit `src/data/projects.js` and add your projects:
```javascript
{
  id: 1,
  title: "Your Project Name",
  description: "What your project does",
  image: "https://image-url.com/image.jpg",
  tech: ["React", "Node.js", "MongoDB"],
  github: "https://github.com/yourname/project",
  live: "https://project-live-url.com",
}
```

#### Update Your Skills
Edit `src/data/skills.js`:
```javascript
frontend: [
  { name: "React", level: 95 },
  { name: "JavaScript", level: 90 },
  // Add more skills
]
```

#### Add Your Experience
Edit `src/data/experience.js`:
```javascript
{
  id: 1,
  type: "work",
  title: "Your Job Title",
  company: "Company Name",
  period: "2023 - Present",
  description: "What you did",
  skills: ["React", "Node.js"],
}
```

#### Update Contact Info
Edit `src/pages/Contact.jsx`:
```javascript
const contactInfo = [
  {
    icon: FiMail,
    label: 'Email',
    value: 'your@email.com',
    href: 'mailto:your@email.com',
  },
  // Update other contact info
];
```

### Step 4: Add Your Resume
1. Create a PDF of your resume
2. Place it in `public/resume.pdf`

### Step 5: Customize Colors (Optional)
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: '#6366f1',    // Change to your color
  secondary: '#ec4899',  // Change to your color
}
```

### Step 6: Build for Production
```bash
npm run build
```
Your optimized portfolio will be in the `dist` folder.

## 📝 Content Checklist

- [ ] Update your name and title in Hero section
- [ ] Add your projects to `src/data/projects.js`
- [ ] Update skills in `src/data/skills.js`
- [ ] Add experience in `src/data/experience.js`
- [ ] Update contact information
- [ ] Add your resume to `public/resume.pdf`
- [ ] Update social media links
- [ ] Change colors in `tailwind.config.js` (optional)
- [ ] Add your photo/avatar (optional)

## 🎨 Customization Tips

### Change Theme Colors
The portfolio uses a primary and secondary color. Update these in `tailwind.config.js`:
```javascript
primary: '#6366f1',    // Indigo
secondary: '#ec4899',  // Pink
```

### Add Your Photo
1. Add an image to `src/assets/images/`
2. Update the About page to use your image instead of the emoji

### Update Social Links
Edit `src/components/Hero.jsx` and `src/pages/Contact.jsx`:
```javascript
const socialLinks = [
  { icon: FiGithub, href: 'https://github.com/yourname', label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://linkedin.com/in/yourname', label: 'LinkedIn' },
  { icon: FiMail, href: 'mailto:your@email.com', label: 'Email' },
];
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Click Deploy

### Deploy to Netlify
1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Select your repository
5. Build command: `npm run build`
6. Publish directory: `dist`

### Deploy to GitHub Pages
1. Update `vite.config.js`:
```javascript
export default defineConfig({
  base: '/your-repo-name/',
  // ... rest of config
})
```
2. Run: `npm run build`
3. Push `dist` folder to `gh-pages` branch

## 📧 Setup EmailJS (Optional)

To enable the contact form:

1. Sign up at [emailjs.com](https://www.emailjs.com/)
2. Create an email service
3. Create an email template
4. Get your Service ID, Template ID, and Public Key
5. Update `src/pages/Contact.jsx`:

```javascript
import emailjs from 'emailjs-com';

// At the top of the component
emailjs.init('YOUR_PUBLIC_KEY');

// In handleSubmit function
const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    await emailjs.send(
      'SERVICE_ID',
      'TEMPLATE_ID',
      formData
    );
    setStatus('success');
  } catch (error) {
    setStatus('error');
  }
};
```

## 🐛 Troubleshooting

### Port 3000 Already in Use
```bash
npm run dev -- --port 3001
```

### Build Fails
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Styles Not Loading
Make sure `src/index.css` is imported in `src/main.jsx`

## 📚 File Locations Quick Reference

| What to Edit | File |
|--------------|------|
| Name & Title | `src/components/Hero.jsx` |
| Projects | `src/data/projects.js` |
| Skills | `src/data/skills.js` |
| Experience | `src/data/experience.js` |
| Contact Info | `src/pages/Contact.jsx` |
| Colors | `tailwind.config.js` |
| About Text | `src/pages/About.jsx` |

## ✨ Next Steps

1. ✅ Customize your information
2. ✅ Add your projects
3. ✅ Update your skills
4. ✅ Add your experience
5. ✅ Deploy to production
6. ✅ Share with the world!

## 🎓 Learn More

- [React Documentation](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Guide](https://www.framer.com/motion)
- [Vite Documentation](https://vitejs.dev)

---

**Happy building! 🚀**
