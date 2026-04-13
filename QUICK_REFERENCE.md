# 🎯 Quick Reference Guide

## Common Commands

### Development
```bash
npm run dev      # Start development server at http://localhost:5173
npm run build    # Build for production to dist/ folder
npm run preview  # Preview production build locally
npm run lint     # Run ESLint checks
```

### Installation
```bash
npm install      # Install all dependencies
npm install -D package-name  # Add dev dependency
npm install package-name     # Add regular dependency
```

---

## File Locations for Customization

### Update Content
**File:** `src/constants/data.ts`
- Personal info (name, email, phone)
- Education details
- Skills
- Projects
- Experience
- Certifications
- Social links

### Update Styling
**File:** `tailwind.config.js`
- Colors
- Fonts
- Animations
- Custom themes

### Update Animations
**File:** `src/utils/animations.ts`
- Framer Motion variants
- Timing and easing
- Scroll animation triggers

### Update Global Styles
**File:** `src/index.css`
- Custom CSS
- Scrollbar styling
- Selection colors
- Responsive adjustments

---

## Component Overview

| Component | Purpose | File |
|-----------|---------|------|
| Navbar | Navigation bar | `src/components/Navbar.tsx` |
| Hero | Hero section | `src/components/Hero.tsx` |
| About | About section | `src/components/About.tsx` |
| Skills | Skills display | `src/components/Skills.tsx` |
| Projects | Project showcase | `src/components/Projects.tsx` |
| Experience | Work experience | `src/components/Experience.tsx` |
| Education | Education timeline | `src/components/Education.tsx` |
| Certifications | Certificates display | `src/components/Certifications.tsx` |
| Contact | Contact section | `src/components/Contact.tsx` |
| Footer | Footer section | `src/components/Footer.tsx` |

---

## Adding a New Section

### Step 1: Create Component
Create file: `src/components/NewSection.tsx`

```typescript
import { motion } from 'framer-motion';
import { fadeInUp } from '../utils/animations';

const NewSection = () => {
  return (
    <section id="new-section" className="py-20 bg-primary">
      <div className="max-w-5xl mx-auto px-4">
        <motion.h2 {...fadeInUp} className="text-4xl font-bold text-neon-blue mb-8">
          New Section
        </motion.h2>
        {/* Your content */}
      </div>
    </section>
  );
};

export default NewSection;
```

### Step 2: Import in App.tsx
```typescript
import NewSection from './components/NewSection';

// In App component JSX:
<NewSection />
```

### Step 3: Update Navbar
In `src/components/Navbar.tsx`, add to `navItems`:
```typescript
{ label: 'New Section', id: 'new-section' }
```

---

## Updating Resume Data

### Add New Project
In `src/constants/data.ts`:

```typescript
{
  id: 4,
  title: 'Project Name',
  description: 'Project description',
  technologies: ['React', 'Python'],
  features: ['Feature 1', 'Feature 2'],
  impact: 'Impact statement',
  link: '#',
}
```

### Add New Skill
In `src/constants/data.ts`:

```typescript
{
  id: 5,
  category: 'New Category',
  items: ['Skill 1', 'Skill 2', 'Skill 3'],
}
```

---

## Color Reference

```css
Primary Background:    #0f172a
Secondary Background:  #1e293b
Accent (Default):      #0ea5e9

Neon Colors:
- Blue:               #00d4ff
- Purple:             #a855f7
- Pink:               #ec4899
- Orange (Optional):  #f97316

Text:
- Main:               #e0e7ff
- Secondary:          #9ca3af
- Muted:              #6b7280
```

---

## Animation Reference

### Common Animation Props
```typescript
// Fade in from bottom
initial={{ opacity: 0, y: 30 }}
whileInView={{ opacity: 1, y: 0 }}

// Fade in from left
initial={{ opacity: 0, x: -50 }}
whileInView={{ opacity: 1, x: 0 }}

// Scale in
initial={{ opacity: 0, scale: 0.8 }}
whileInView={{ opacity: 1, scale: 1 }}

// Hover scale
whileHover={{ scale: 1.05 }}
whileTap={{ scale: 0.95 }}

// Rotation
animate={{ rotate: 360 }}
transition={{ duration: 3, repeat: Infinity }}
```

---

## Responsive Breakpoints

Tailwind CSS defaults used:

```
sm:  640px
md:  768px
lg:  1024px
xl:  1280px
2xl: 1536px
```

Usage:
```html
<div class="md:grid-cols-2 lg:grid-cols-3">
```

---

## Deployment Quick Links

- [Vercel](https://vercel.com) - Recommended
- [Netlify](https://netlify.com)
- [GitHub Pages](https://pages.github.com)
- [Railway](https://railway.app)
- [Render](https://render.com)
- [AWS Amplify](https://aws.amazon.com/amplify)

See `DEPLOYMENT.md` for detailed guides.

---

## Browser DevTools Tips

### Chrome/Edge
1. Press `F12` to open DevTools
2. Check Console for errors
3. Use Lighthouse for performance
4. Use Network tab to check load times

### Performance
```bash
# Build analysis
npm list --depth=0
```

---

## Troubleshooting

### Dev server won't start
```bash
# Kill port 5173 if in use
sudo lsof -i :5173
kill -9 <PID>

# Or restart
npm run dev
```

### Build fails
```bash
# Clean and rebuild
rm -rf dist node_modules
npm install
npm run build
```

### TypeScript errors
```bash
# Check types
npm run build

# Fix imports
npx tsc --noEmit
```

---

## SEO Checklist

- ✅ Meta title and description in `index.html`
- ✅ Open Graph tags for social sharing
- ✅ Open Graph image (optional)
- ✅ Semantic HTML structure
- ✅ Proper heading hierarchy
- ✅ Alt text for images
- ✅ Mobile responsive design
- ✅ Page speed optimized

---

## Performance Checklist

- ✅ Lighthouse score monitoring
- ✅ Bundle size < 150KB
- ✅ Images optimized
- ✅ CSS purged (Tailwind does this)
- ✅ Animations performant (60fps)
- ✅ No console errors
- ✅ No unused imports
- ✅ Proper code splitting

---

## Publishing Checklist

Before deploying:

- [ ] Updated all content in `data.ts`
- [ ] Tested all links
- [ ] Tested contact form UI
- [ ] Checked mobile responsiveness
- [ ] Ran ESLint (`npm run lint`)
- [ ] Ran production build (`npm run build`)
- [ ] No console errors/warnings
- [ ] Animations work smoothly
- [ ] Page loads quickly
- [ ] All sections scroll correctly
- [ ] Meta tags are correct
- [ ] Social links are updated

---

## Git Commands

```bash
git add .                    # Stage all changes
git commit -m "message"      # Commit changes
git push                     # Push to GitHub
git log --oneline           # View commit history
git status                  # Check status
```

---

## Useful Resources

- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion)
- [Vite Docs](https://vitejs.dev)
- [TypeScript](https://www.typescriptlang.org)
- [MDN Web Docs](https://developer.mozilla.org)

---

## Contact & Support

**Portfolio Author:** Raushan Kumar
- Email: rk446842@gmail.com
- Phone: +91-8226822758
- Location: Greater Noida, India

---

## Quick Stats

- 📄 Components: 10
- 🎨 Sections: 9
- 💾 Total Code: ~5500 lines
- 📦 Bundle Size: 107KB (gzipped)
- ⚡ Build Time: ~490ms
- 🚀 Deployment Options: 6+

---

**Last Updated:** April 13, 2026
**Version:** 1.0.0 - Production Ready ✅
