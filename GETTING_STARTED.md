# Getting Started with Hector Affiliate Program

This guide will help you set up and run the Hector Affiliate Program landing page on your local machine.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 18 or higher)
  - Download from [nodejs.org](https://nodejs.org/)
  - Verify installation: `node --version`

- **npm** (comes with Node.js) or **yarn**
  - Verify npm: `npm --version`
  - Or install yarn: `npm install -g yarn`

## Step 1: Install Dependencies

Open your terminal in the project directory and run:

```bash
npm install
```

This will install all required dependencies including React, Vite, Tailwind CSS, and other packages.

## Step 2: Start Development Server

```bash
npm run dev
```

This command will:
- Start the Vite development server
- Open your browser automatically at `http://localhost:3000`
- Enable Hot Module Replacement (HMR) for instant updates

You should see the landing page running!

## Step 3: Make Changes

The project uses a component-based architecture. Here's where to find things:

### Components
- **src/components/** - All React components
- **src/App.jsx** - Main application component
- **src/index.css** - Global styles and Tailwind directives

### Styling
- Uses Tailwind CSS utility classes
- Custom colors defined in `tailwind.config.js`
- Custom animations in `src/index.css`

### Navigation
The navbar uses smooth scrolling to section IDs. Each section has an `id` attribute:
- `#hero`
- `#benefits`
- `#how-it-works`
- `#who-can-join`
- `#faq`

## Step 4: Build for Production

When ready to deploy:

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

Preview the production build:

```bash
npm run preview
```

## Common Tasks

### Adding a New Component

1. Create file in `src/components/`:
```jsx
// src/components/NewComponent.jsx
import React from 'react';

const NewComponent = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2>New Section</h2>
      </div>
    </section>
  );
};

export default NewComponent;
```

2. Import and use in `App.jsx`:
```jsx
import NewComponent from './components/NewComponent';

function App() {
  return (
    <div className="App">
      {/* ... other components */}
      <NewComponent />
    </div>
  );
}
```

### Modifying Colors

Edit `tailwind.config.js`:

```js
theme: {
  extend: {
    colors: {
      'custom-color': '#FF0000',
    }
  }
}
```

Use in components:
```jsx
<div className="bg-custom-color text-white">
  Content
</div>
```

### Adding Environment Variables

1. Create `.env` file (copy from `.env.example`)
2. Add variables with `VITE_` prefix:
```
VITE_API_URL=https://api.example.com
```

3. Access in code:
```jsx
const apiUrl = import.meta.env.VITE_API_URL;
```

## Project Structure Overview

```
src/
├── components/          # React components
│   ├── Navbar.jsx      # Navigation
│   ├── Hero.jsx        # Hero section
│   ├── FAQ.jsx         # FAQ accordion
│   └── ...             # Other sections
├── hooks/              # Custom React hooks
├── utils/              # Helper functions
├── App.jsx             # Main app component
├── main.jsx           # Entry point
└── index.css          # Global styles
```

## Key Files

- **package.json** - Dependencies and scripts
- **vite.config.js** - Vite configuration
- **tailwind.config.js** - Tailwind customization
- **index.html** - HTML entry point

## Development Tips

### Hot Reload
Vite provides instant Hot Module Replacement. Changes to:
- Components → Instant update
- Styles → Instant update
- Config files → Requires server restart

### React DevTools
Install [React Developer Tools](https://react.dev/learn/react-developer-tools) browser extension for debugging.

### Tailwind IntelliSense
Install [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss) VS Code extension for autocomplete.

## Troubleshooting

### Port Already in Use
If port 3000 is busy:
```bash
# Vite will automatically try the next available port
# Or specify a different port in vite.config.js
```

### Node Modules Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

### Build Errors
```bash
# Clear cache and rebuild
npm run build -- --force
```

### Style Not Updating
```bash
# Restart dev server
# Press Ctrl+C, then npm run dev
```

## Next Steps

1. **Customize Content** - Edit component text and data
2. **Adjust Colors** - Modify Tailwind config
3. **Add Analytics** - Configure Google Analytics or Facebook Pixel
4. **Deploy** - Use Netlify, Vercel, or GitHub Pages

## Resources

- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [Font Awesome Icons](https://fontawesome.com/icons)

## Need Help?

- Check the main `README.md` for detailed documentation
- Review component code for implementation examples
- Search for similar patterns in existing components

---

**Happy coding! 🚀**
