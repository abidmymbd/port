# 🎨 Daryl Smith - Portfolio Website

A modern, responsive portfolio website built with **Next.js** and **Tailwind CSS** featuring a dark theme with orange accents.

## 📋 Project Overview

This is a professional portfolio website showcasing creative design and development work. The site includes:
- Responsive header with navigation
- Hero section with profile introduction
- Resume section (Education & Work Experience)
- Skills section with progress bars
- Portfolio grid showcasing projects
- Blog section with featured articles
- Pricing plans
- Contact form
- Footer with links and social media

## 🛠️ Tech Stack

- **Framework**: Next.js 15+ (App Router)
- **Styling**: Tailwind CSS v4
- **Language**: TypeScript
- **Font**: Geist (Google Fonts)
- **Deployment**: Vercel or Netlify

## 📁 Folder Structure

```
/app
  ├── layout.tsx          # Root layout with dark theme
  ├── page.tsx            # Main page (combines all components)
  ├── globals.css         # Global styles and theme
  └── favicon.ico

/components
  ├── Sidebar.tsx         # Left sidebar with navigation
  ├── Header.tsx          # Top header with logo and nav
  ├── HeroSection.tsx     # Profile intro section
  ├── Resume.tsx          # Education & experience
  ├── Skills.tsx          # Skill bars
  ├── Portfolio.tsx       # Project grid
  ├── Blog.tsx            # Blog posts
  ├── Pricing.tsx         # Pricing plans
  ├── Contact.tsx         # Contact form
  └── Footer.tsx          # Footer with links

/public                   # Static assets (images, icons)
```

## 🚀 Quick Start

### 1. **Installation**
```bash
# Clone the repository (or download as ZIP)
git clone <repository-url>
cd portfolio-website

# Install dependencies
npm install
```

### 2. **Run Locally**
```bash
# Start development server
npm run dev

# Open in browser
# http://localhost:3000
```

### 3. **Build for Production**
```bash
# Create optimized build
npm run build

# Test production build locally
npm run start
```

## 🎨 Customization Guide

### Change Colors
Edit the color values in:
- `/app/globals.css` - CSS variables
- Use `bg-[#ffa500]` for orange, `text-white` for text, `bg-[#0f0f0f]` for dark background

### Update Content
- **Header**: Edit `/components/Header.tsx`
- **Profile Info**: Edit `/components/HeroSection.tsx`
- **Resume**: Edit `/components/Resume.tsx`
- **Skills**: Edit `/components/Skills.tsx`
- **Portfolio**: Edit `/components/Portfolio.tsx`
- **Blog**: Edit `/components/Blog.tsx`
- **Pricing**: Edit `/components/Pricing.tsx`
- **Contact**: Edit `/components/Contact.tsx`

### Replace Images
- Update image URLs in components (currently using Unsplash)
- For local images, save to `/public/images/` and reference like: `src="/images/my-image.jpg"`

### Update Metadata
Edit `/app/layout.tsx`:
```typescript
export const metadata: Metadata = {
  title: 'Your Name - Portfolio',
  description: 'Your description here',
}
```

## 📱 Responsive Design

The site is fully responsive:
- **Mobile**: Single column, sidebar hidden
- **Tablet**: 2-column grid layouts
- **Desktop**: Full 2-column layout with sidebar

### Breakpoints Used:
- `md:` - Tablet (768px+)
- `lg:` - Desktop (1024px+)

## ✨ Features

✅ Dark theme with orange accents
✅ Fully responsive design
✅ Semantic HTML structure
✅ SEO optimized
✅ Fast performance
✅ Accessible
✅ Easy to customize
✅ Component-based architecture

## 🚀 Deployment

### Deploy to Vercel (Recommended)
```bash
# Push code to GitHub
git push origin main

# Go to vercel.com, connect your GitHub repo
# Vercel automatically deploys on push
```

### Deploy to Netlify
```bash
# Run build
npm run build

# Deploy the 'out' folder to Netlify
# Or connect GitHub for automatic deployments
```

## 📊 Performance

- ⚡ **Lighthouse Score**: 95+ (target)
- 🎯 **Core Web Vitals**: Optimized
- 📦 **Bundle Size**: Minimal with Next.js optimizations
- 🖼️ **Images**: Optimized with Next.js Image component

## 🔍 SEO Best Practices Implemented

✅ Semantic HTML (`<header>`, `<main>`, `<section>`, `<footer>`)
✅ Meta tags in layout
✅ Alt text for all images
✅ Proper heading hierarchy (h1, h2, h3)
✅ Mobile responsive meta tag
✅ Optimized page speed

## ♿ Accessibility

✅ Semantic HTML structure
✅ Proper color contrast (WCAG AA)
✅ Alt text for images
✅ Form labels
✅ Keyboard navigation support

## 📝 Component Details

### Sidebar
- Hidden on mobile, visible on lg+ screens
- Navigation icons
- Social media links

### Header
- Logo and branding
- Navigation menu
- CTA button

### Hero Section
- Profile image
- Title and introduction
- Brief bio
- Download CV button

### Resume
- Education timeline
- Work experience
- Timeline visualization with dots

### Skills
- Skill name and percentage
- Animated progress bars
- 2-column grid layout

### Portfolio
- Filter buttons
- Project grid (1-3 columns responsive)
- Hover effects
- Category labels

### Blog
- Featured articles
- Category and date
- 2-column grid
- Hover animations

### Pricing
- 4 pricing tiers
- Feature lists
- CTA buttons
- Highlight option

### Contact
- Contact form
- Name, email, subject, message fields
- Submit button

## 🛠️ Dependencies

```json
{
  "next": "^15.0.0",
  "react": "^19.0.0",
  "tailwindcss": "^4.0.0"
}
```

No external UI library dependencies - pure Tailwind CSS styling!

## 📚 Beginner Tips

1. **Edit Text**: Find text in component files and change it
2. **Change Colors**: Use color codes like `#ffa500` or Tailwind classes
3. **Add Images**: Download images and save to `/public/`, then use in components
4. **Add Sections**: Copy a component file and modify it
5. **Styling**: Use Tailwind classes (no CSS needed!)

## 🎓 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Guide](https://tailwindcss.com/docs)
- [React Docs](https://react.dev)
- [Vercel Deployment](https://vercel.com/docs)

## 💡 Tips for Beginners

### Understanding the Structure
```
Your site displays in this order:
1. Sidebar (left) + Header (top)
2. Hero Section (intro)
3. Resume Section
4. Skills Section
5. Portfolio Section
6. Blog Section
7. Pricing Section
8. Contact Section
9. Footer
```

### Making Changes
1. Open a component file (e.g., `HeroSection.tsx`)
2. Find the text or content you want to change
3. Edit it
4. Save the file
5. The browser will auto-refresh!

### Understanding Tailwind CSS
- `bg-[#0f0f0f]` = background color
- `text-white` = text color
- `p-8` = padding (8 units)
- `flex` = flexbox layout
- `grid` = grid layout
- `rounded-lg` = rounded corners
- `hover:` = on mouse hover

## 📞 Support

- Check Next.js docs for framework questions
- Check Tailwind docs for styling questions
- Review component files for structure examples

## 📄 License

Feel free to use this template for your portfolio!

---

**Made with ❤️ for creative developers and designers**
