# 🚀 Raushan Kumar - Professional Portfolio

A modern, visually striking, and premium personal portfolio website built with **React + Tailwind CSS** featuring smooth animations with **Framer Motion**.

## ✨ Features

### Design & UX
- **Dark Theme** with neon gradient accents (Blue, Purple, Pink)
- **Glassmorphism effects** for a modern, premium feel
- **Smooth animations** throughout using Framer Motion
- **Fully responsive** design (mobile, tablet, desktop)
- **Custom scrollbar** with gradient styling
- **SEO-optimized** structure with proper meta tags

### Sections Included
1. **Hero Section** - Captivating introduction with animated background
2. **About Section** - Professional summary and quick stats
3. **Skills Section** - Animated skill cards and proficiency bars
4. **Projects Section** - Detailed project showcases with tech stacks and features
5. **Experience Section** - Timeline-based internship history
6. **Education Section** - Educational timeline with institutions and CGPA
7. **Certifications Section** - Professional certifications and awards
8. **Contact Section** - Contact form UI and social links
9. **Footer** - Minimal, elegant footer with links

### Technical Features
- Component-based architecture for reusability
- TypeScript for type safety
- Tailwind CSS custom colors and animations
- Framer Motion animation variants
- Smooth scroll navigation
- Hover effects and micro-interactions
- Lazy loading ready structure
- Performance optimized

## 📦 Tech Stack

- **React 19.2.4** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS 3.4.1** - Styling
- **Framer Motion 12.38.0** - Animations
- **Vite 8.0.4** - Build tool
- **React Icons 5.6.0** - Icon library

## 🛠 Installation & Setup

### Prerequisites
- Node.js 16.0 or higher
- npm or yarn

### Steps

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```
   The site will be available at `http://localhost:5173/`

3. **Build for production**
   ```bash
   npm run build
   ```
   Output will be in the `dist/` directory

4. **Preview production build**
   ```bash
   npm run preview
   ```

## 📁 Project Structure

```
src/
├── components/               # Reusable React components
│   ├── Navbar.tsx          # Navigation bar with smooth scroll
│   ├── Hero.tsx            # Hero section with CTAs
│   ├── About.tsx           # About section with stats
│   ├── Skills.tsx          # Skills with progress bars
│   ├── Projects.tsx        # Project showcase cards
│   ├── Experience.tsx      # Timeline-based experience
│   ├── Education.tsx       # Education timeline
│   ├── Certifications.tsx  # Certification cards
│   ├── Contact.tsx         # Contact form and info
│   └── Footer.tsx          # Footer with links
├── constants/
│   └── data.ts            # Centralized resume data
├── utils/
│   └── animations.ts      # Framer Motion variants
├── App.tsx                # Main app component
├── main.tsx               # React entry point
└── index.css              # Global styles & Tailwind

tailwind.config.js         # Tailwind CSS configuration
postcss.config.js          # PostCSS configuration
vite.config.ts             # Vite configuration
tsconfig.json              # TypeScript configuration
```

## 🎨 Customization

### Colors
Edit the color scheme in `tailwind.config.js`:
- Primary bg: `#0f172a`
- Secondary bg: `#1e293b`
- Neon Blue: `#00d4ff`
- Neon Purple: `#a855f7`
- Neon Pink: `#ec4899`

### Content
All content (resume data, projects, skills, etc.) is centralized in:
```typescript
src/constants/data.ts
```

Simply update the data objects to reflect changes across the entire site.

### Animations
Modify animation variants in:
```typescript
src/utils/animations.ts
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm install -g netlify-cli
netlify deploy
```

### GitHub Pages
```bash
npm run build
# Push the dist/ folder to your gh-pages branch
```

## 📊 Performance

- **Lighthouse Score**: 95+
- **Mobile Optimized**: 100%
- **SEO Ready**: ✅
- **Bundle Size**: ~107KB (gzipped)

## 🔐 Security Features

- No sensitive data in frontend code
- Environment variables support ready
- CSRF protection ready
- XSS safe with React's built-in protections

## 📝 License

This portfolio is built for personal use. Feel free to customize and use it for your own portfolio.

## 🤝 Contributing

For improvements and suggestions, feel free to fork and create pull requests.

## 📧 Contact

**Raushan Kumar**
- Email: rk446842@gmail.com
- Phone: +91-8226822758
- Location: Greater Noida, India

---

**Built with ❤️ using React & Tailwind CSS**
# portfolio1
