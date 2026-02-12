# Complete Setup Instructions

## 📋 Project Overview

Your production-ready developer portfolio has been created with:

✅ **Modern Tech Stack**
- React 18 with Vite
- Tailwind CSS for styling
- Framer Motion for animations
- React Router for navigation
- React Icons for icons

✅ **Professional Features**
- Fully responsive design (mobile, tablet, desktop)
- Dark/Light mode toggle
- Smooth animations and transitions
- Glassmorphism effects
- SEO-friendly structure
- Accessible (ARIA compliant)
- Contact form ready for EmailJS

✅ **6 Complete Pages**
- Home (Hero + Previews)
- About (Bio + Education)
- Projects (Showcase + Filters)
- Skills (By Category)
- Experience (Timeline)
- Contact (Form + Info)

## 🎯 Installation & Setup

### 1. Install Dependencies
```bash
cd portfolio
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
The portfolio will automatically open at `http://localhost:3000`

### 3. Customize Your Portfolio

#### A. Update Your Name & Title
**File:** `src/components/Hero.jsx` (Line ~50)
```javascript
<h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
  Hi, I'm <span className="gradient-text">Your Name</span>
</h1>
```

#### B. Add Your Projects
**File:** `src/data/projects.js`

Replace the sample projects with your own:
```javascript
{
  id: 1,
  title: "Your Project Title",
  description: "Brief description of what your project does",
  image: "https://images.unsplash.com/photo-xxx", // Use real image URL
  tech: ["React", "Node.js", "MongoDB"],
  github: "https://github.com/yourname/project",
  live: "https://your-project-url.com",
}
```

#### C. Update Your Skills
**File:** `src/data/skills.js`

Update the skill levels (0-100):
```javascript
export const skills = {
  frontend: [
    { name: "React", level: 95 },
    { name: "JavaScript", level: 90 },
    { name: "TypeScript", level: 85 },
    // Add your skills
  ],
  backend: [
    // Add backend skills
  ],
  database: [
    // Add database skills
  ],
  tools: [
    // Add tools
  ],
};
```

#### D. Add Your Experience
**File:** `src/data/experience.js`

Add your work history, education, and certifications:
```javascript
{
  id: 1,
  type: "work", // or "education" or "certification"
  title: "Your Job Title",
  company: "Company Name",
  period: "2023 - Present",
  description: "What you accomplished",
  skills: ["React", "Node.js"],
}
```

#### E. Update Contact Information
**File:** `src/pages/Contact.jsx` (Lines ~100-110)

Update your contact details:
```javascript
const contactInfo = [
  {
    icon: FiMail,
    label: 'Email',
    value: 'your@email.com',
    href: 'mailto:your@email.com',
  },
  {
    icon: FiPhone,
    label: 'Phone',
    value: '+1 (555) 123-4567',
    href: 'tel:+15551234567',
  },
  {
    icon: FiMapPin,
    label: 'Location',
    value: 'Your City, State',
    href: '#',
  },
];
```

#### F. Update Social Links
**File:** `src/components/Hero.jsx` (Lines ~20-25)

Update your social media URLs:
```javascript
const socialLinks = [
  { icon: FiGithub, href: 'https://github.com/yourname', label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://linkedin.com/in/yourname', label: 'LinkedIn' },
  { icon: FiMail, href: 'mailto:your@email.com', label: 'Email' },
];
```

#### G. Add Your Resume
1. Create a PDF of your resume
2. Place it in the `public/` folder
3. Name it `resume.pdf`
4. The download button will automatically work

#### H. Customize Colors (Optional)
**File:** `tailwind.config.js` (Lines ~8-11)

Change the primary and secondary colors:
```javascript
colors: {
  primary: '#6366f1',    // Change to your preferred color
  secondary: '#ec4899',  // Change to your preferred color
  dark: '#0f172a',
  light: '#f8fafc',
}
```

## 🎨 Customization Guide

### Add Your Photo
1. Add an image file to `src/assets/images/`
2. Update `src/pages/About.jsx` to use your image:
```javascript
<img 
  src="/src/assets/images/your-photo.jpg" 
  alt="Your Name"
  className="w-64 h-64 rounded-full object-cover"
/>
```

### Change Hero Subtitle
**File:** `src/components/Hero.jsx` (Line ~55)
```javascript
<motion.p
  variants={itemVariants}
  className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto"
>
  Your professional tagline here
</motion.p>
```

### Update About Page Bio
**File:** `src/pages/About.jsx` (Lines ~40-50)

Replace the sample text with your bio.

### Modify Project Filters
**File:** `src/pages/Projects.jsx` (Line ~10)

Update the categories array:
```javascript
const categories = ['all', 'React', 'Node.js', 'MongoDB', 'Firebase'];
```

## 📧 Setup EmailJS (Optional)

To enable the contact form to send emails:

### Step 1: Create EmailJS Account
1. Go to [emailjs.com](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email

### Step 2: Create Email Service
1. Go to "Email Services"
2. Click "Add Service"
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the setup instructions
5. Copy your **Service ID**

### Step 3: Create Email Template
1. Go to "Email Templates"
2. Click "Create New Template"
3. Set up your template with variables:
   - `{{name}}` - Visitor's name
   - `{{email}}` - Visitor's email
   - `{{message}}` - Visitor's message
4. Copy your **Template ID**

### Step 4: Get Public Key
1. Go to "Account" → "API Keys"
2. Copy your **Public Key**

### Step 5: Update Contact Form
**File:** `src/pages/Contact.jsx`

Add at the top:
```javascript
import emailjs from 'emailjs-com';

// Initialize EmailJS (add this inside the Contact component)
useEffect(() => {
  emailjs.init('YOUR_PUBLIC_KEY');
}, []);
```

Update the `handleSubmit` function:
```javascript
const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setStatus('');

  try {
    await emailjs.send(
      'SERVICE_ID',
      'TEMPLATE_ID',
      {
        name: formData.name,
        email: formData.email,
        message: formData.message,
      }
    );
    setStatus('success');
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setStatus(''), 3000);
  } catch (error) {
    setStatus('error');
    setTimeout(() => setStatus(''), 3000);
  } finally {
    setLoading(false);
  }
};
```

## 🚀 Build & Deploy

### Build for Production
```bash
npm run build
```
This creates an optimized `dist` folder ready for deployment.

### Deploy to Vercel (Recommended)
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Click "Deploy"

### Deploy to Netlify
1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Select your repository
5. Build command: `npm run build`
6. Publish directory: `dist`
7. Click "Deploy"

### Deploy to GitHub Pages
1. Update `vite.config.js`:
```javascript
export default defineConfig({
  base: '/your-repo-name/',
  // ... rest
})
```
2. Run: `npm run build`
3. Push the `dist` folder to `gh-pages` branch

## 📁 File Structure Reference

```
portfolio/
├── src/
│   ├── components/          # Reusable UI components
│   ├── pages/              # Page components
│   ├── data/               # Static data (projects, skills, experience)
│   ├── hooks/              # Custom React hooks
│   ├── layouts/            # Layout components
│   ├── App.jsx             # Main app with routing
│   ├── main.jsx            # React entry point
│   └── index.css           # Global styles
├── public/                 # Static files (favicon, resume)
├── package.json            # Dependencies
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind configuration
└── index.html              # HTML entry point
```

## ✅ Customization Checklist

- [ ] Update your name and title
- [ ] Add your projects (at least 3)
- [ ] Update your skills
- [ ] Add your work experience
- [ ] Update contact information
- [ ] Add your resume to `public/resume.pdf`
- [ ] Update social media links
- [ ] Change colors (optional)
- [ ] Add your photo (optional)
- [ ] Setup EmailJS (optional)
- [ ] Test all pages and links
- [ ] Build and deploy

## 🐛 Troubleshooting

### Port 3000 Already in Use
```bash
npm run dev -- --port 3001
```

### Dependencies Installation Issues
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build Fails
```bash
npm run build -- --debug
```

### Styles Not Applied
Make sure `src/index.css` is imported in `src/main.jsx`

## 📚 Documentation Files

- **README.md** - Project overview and features
- **QUICK_START.md** - Quick customization guide
- **PROJECT_STRUCTURE.md** - Detailed file structure
- **SETUP_INSTRUCTIONS.md** - This file

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion)
- [React Router](https://reactrouter.com)

## 🎉 You're All Set!

Your portfolio is ready to customize. Start by updating your information in the data files, then deploy it to share with the world!

**Questions?** Check the documentation files or refer to the learning resources above.

---

**Happy building! 🚀**
