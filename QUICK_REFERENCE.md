# Quick Reference Cheat Sheet

Fast reference for common tasks and commands in the Hector Affiliate Program project.

## 📦 NPM Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 🎨 Tailwind CSS Classes

### Colors
```jsx
// Brand colors
bg-hector-blue          // #0066FF
bg-hector-purple        // #A300FF
bg-hector-pink          // #FF007A
bg-hector-black         // #000000
bg-hector-dark-grey     // #333333
bg-hector-light-grey    // #F7F7FA

// Gradients
bg-gradient-to-r from-hector-blue to-hector-purple
bg-gradient-to-br from-hector-blue via-hector-purple to-hector-pink
```

### Common Patterns
```jsx
// Container
<div className="container mx-auto px-6">

// Section
<section className="py-20 bg-white">

// Card
<div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">

// Button (Primary CTA)
<button className="cta-button px-8 py-4 rounded-xl font-semibold text-white">

// Grid (2 columns)
<div className="grid md:grid-cols-2 gap-8">

// Grid (4 columns)
<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
```

## 🧩 Component Import/Export

### Create Component
```jsx
// src/components/MyComponent.jsx
import React from 'react';

const MyComponent = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2>My Component</h2>
      </div>
    </section>
  );
};

export default MyComponent;
```

### Use Component
```jsx
// src/App.jsx
import MyComponent from './components/MyComponent';

function App() {
  return (
    <div className="App">
      <MyComponent />
    </div>
  );
}
```

## 🔄 State Management

### useState Hook
```jsx
import React, { useState } from 'react';

const MyComponent = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <button onClick={() => setIsOpen(!isOpen)}>
      {isOpen ? 'Close' : 'Open'}
    </button>
  );
};
```

### useEffect Hook
```jsx
import React, { useEffect } from 'react';

const MyComponent = () => {
  useEffect(() => {
    // Runs on mount
    console.log('Component mounted');
    
    return () => {
      // Cleanup on unmount
      console.log('Component unmounted');
    };
  }, []); // Empty array = run once
  
  return <div>Component</div>;
};
```

## 🎯 Event Handling

### onClick
```jsx
<button onClick={() => console.log('Clicked')}>
  Click Me
</button>

// With function
const handleClick = () => {
  console.log('Clicked');
};

<button onClick={handleClick}>
  Click Me
</button>
```

### Smooth Scroll
```jsx
const scrollToSection = (sectionId) => {
  const element = document.getElementById(sectionId);
  if (element) {
    const navbarHeight = 80;
    const targetPosition = element.offsetTop - navbarHeight - 20;
    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });
  }
};

<button onClick={() => scrollToSection('faq')}>
  Go to FAQ
</button>
```

## 🗂️ File Structure Quick Map

```
src/
├── components/          # All UI components
│   ├── Navbar.jsx      # Top navigation
│   ├── Hero.jsx        # First section
│   ├── FAQ.jsx         # Questions
│   └── Footer.jsx      # Bottom section
├── hooks/              # Custom hooks
│   └── useScrollAnimation.js
├── utils/              # Helper functions
│   ├── analytics.js
│   └── helpers.js
├── App.jsx             # Main component
├── main.jsx           # Entry point
└── index.css          # Global styles
```

## 🎨 Gradient Backgrounds

```jsx
// Blue to Purple
className="bg-gradient-to-r from-hector-blue to-hector-purple"

// Blue to Cyan
className="bg-gradient-to-br from-hector-blue to-cyan-400"

// Purple to Pink
className="bg-gradient-to-br from-hector-purple to-pink-400"

// Full gradient (Hero/CTA)
className="bg-gradient-to-br from-hector-blue via-hector-purple to-hector-pink"
```

## 🔤 Text Styles

```jsx
// Gradient Text
className="bg-gradient-to-r from-hector-blue to-hector-purple bg-clip-text text-transparent"

// Headings
className="text-4xl lg:text-5xl font-bold text-hector-black"

// Body Text
className="text-lg text-hector-dark-grey leading-relaxed"

// Small Text
className="text-sm text-gray-600"
```

## 📐 Layout Patterns

### Centered Content
```jsx
<div className="text-center max-w-4xl mx-auto mb-16">
  <h2>Centered Title</h2>
  <p>Centered text</p>
</div>
```

### Two-Column Layout
```jsx
<div className="grid lg:grid-cols-2 gap-12 items-center">
  <div>Left column</div>
  <div>Right column</div>
</div>
```

### Card Grid
```jsx
<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
  {items.map((item, index) => (
    <div key={index} className="card">
      {item.content}
    </div>
  ))}
</div>
```

## 🎭 Animation Classes

```jsx
// Hover lift
className="transform hover:-translate-y-2 transition-all duration-300"

// Float animation
className="animate-float"
className="animate-float-delayed"

// Fade in
className="animate-fade-in"

// Custom transition
className="transition-all duration-300"
```

## 🖼️ Icons (Font Awesome)

```jsx
// Basic icon
<i className="fas fa-check"></i>

// Sized icon
<i className="fas fa-star text-2xl"></i>

// Colored icon
<i className="fas fa-heart text-red-500"></i>

// In gradient container
<div className="w-12 h-12 bg-gradient-to-br from-hector-blue to-cyan-400 rounded-xl flex items-center justify-center">
  <i className="fas fa-chart-line text-white text-xl"></i>
</div>
```

## 📱 Responsive Classes

```jsx
// Mobile-first approach
className="text-sm md:text-base lg:text-lg"

// Hide on mobile
className="hidden md:block"

// Show on mobile only
className="block md:hidden"

// Responsive grid
className="grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
```

## 🔧 Environment Variables

### Access in Code
```jsx
const apiUrl = import.meta.env.VITE_API_URL;
const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID;
```

### .env File
```bash
VITE_API_URL=https://api.example.com
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

## 🚀 Deployment Commands

```bash
# Netlify
npm run build
netlify deploy --prod --dir=dist

# Vercel
vercel --prod

# GitHub Pages
npm run deploy
```

## 🎯 Common Issues & Fixes

### Port Already in Use
```bash
# Kill process on port 3000 (Mac/Linux)
lsof -ti:3000 | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Clear Node Modules
```bash
rm -rf node_modules package-lock.json
npm install
```

### Clear Build Cache
```bash
rm -rf dist .vite
npm run build
```

### Fix Tailwind Not Working
```bash
# Restart dev server
# Check tailwind.config.js content paths
# Verify @tailwind directives in index.css
```

## 📝 Git Commands

```bash
# Initial commit
git init
git add .
git commit -m "Initial commit"

# Push to GitHub
git remote add origin <your-repo-url>
git push -u origin main

# Create branch
git checkout -b feature-name

# Commit changes
git add .
git commit -m "Description"
git push
```

## 🔍 Debugging

```bash
# Check console
# Open browser DevTools (F12)
# Check Console tab for errors

# React DevTools
# Install React DevTools extension
# Inspect component state/props

# Network tab
# Check failed API requests
# Verify resource loading
```

## 📊 Analytics Tracking

```jsx
// Track event
import { trackEvent } from './utils/analytics';

trackEvent('button_click', {
  button_name: 'Join Now',
  section: 'hero'
});

// Track CTA click
import { trackCTAClick } from './utils/analytics';

trackCTAClick('JOIN NOW', 'hero');
```

## 🎨 Custom Styling

### Add Custom CSS
```css
/* src/index.css */
@layer components {
  .my-custom-class {
    @apply bg-hector-blue text-white px-4 py-2 rounded;
  }
}
```

### Use Custom Class
```jsx
<div className="my-custom-class">
  Styled content
</div>
```

## 🔗 Useful Links

- [React Docs](https://react.dev/)
- [Vite Docs](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Font Awesome Icons](https://fontawesome.com/search)
- [Netlify](https://www.netlify.com/)
- [Vercel](https://vercel.com/)

---

**Bookmark this page for quick reference! 🔖**
