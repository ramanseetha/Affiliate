# Component Documentation

Complete reference for all React components in the Hector Affiliate Program landing page.

## 📁 Component Structure

```
src/components/
├── Navbar.jsx           # Fixed navigation with mobile menu
├── Hero.jsx             # Hero section with dashboard mockup
├── Benefits.jsx         # Benefits and value proposition
├── WhatIsHector.jsx     # Platform features overview
├── WhyPartnerships.jsx  # Partnership rationale
├── WhoCanJoin.jsx       # Target audience profiles
├── CommissionValue.jsx  # Commission value proposition
├── Objections.jsx       # Objection handling
├── Features.jsx         # Affiliate program features
├── HowItWorks.jsx       # Step-by-step process
├── CommissionStick.jsx  # Trust indicators
├── Testimonials.jsx     # Customer testimonials
├── FAQ.jsx              # Frequently asked questions
├── FinalCTA.jsx         # Final call-to-action
├── Footer.jsx           # Site footer
└── ScrollToTop.jsx      # Scroll to top button
```

---

## 🧩 Component Details

### Navbar

**File**: `src/components/Navbar.jsx`

**Purpose**: Fixed navigation bar with smooth scrolling and mobile menu

**State**:
- `isScrolled` - Tracks scroll position for navbar styling
- `isMobileMenuOpen` - Controls mobile menu visibility

**Features**:
- Fixed positioning with blur effect
- Mobile hamburger menu
- Smooth scroll to sections
- Responsive design

**Usage**:
```jsx
<Navbar />
```

**Customization**:
```jsx
// Add new navigation item
<button onClick={() => scrollToSection('new-section')} className="...">
  New Link
</button>
```

---

### Hero

**File**: `src/components/Hero.jsx`

**Purpose**: Main hero section with headline and dashboard mockup

**Features**:
- Large headline with gradient text
- Interactive dashboard card
- Trust badges ($200M+, 98%+)
- Floating animated badges (90%, checkmark)
- Primary CTA button

**Key Elements**:
- Gradient background with blur effects
- 2-column grid layout
- Responsive stacking on mobile

**Customization**:
```jsx
// Update headline
<h1>Your New Headline <span className="gradient">Text</span></h1>

// Update trust badges
<div className="text-2xl font-bold">$300M+</div>
```

---

### Benefits

**File**: `src/components/Benefits.jsx`

**Purpose**: Explains why Amazon professionals should join

**Features**:
- 2-column layout (text + visual)
- Revenue growth chart
- Network value cards
- income messaging

**Key Elements**:
- Dynamic bar chart visualization
- Icon-based value cards
- CTA with commission details

---

### WhatIsHector

**File**: `src/components/WhatIsHector.jsx`

**Purpose**: Showcases Hector AI platform features

**Data Structure**:
```jsx
const features = [
  {
    icon: 'fa-chart-pie',
    gradient: 'from-hector-blue to-cyan-400',
    title: 'Feature Title',
    description: 'Feature description'
  }
];
```

**Features**:
- 4-column feature grid
- Gradient icon containers
- Results banner with metrics
- Hover animations

**Adding New Feature**:
```jsx
{
  icon: 'fa-your-icon',
  gradient: 'from-color-1 to-color-2',
  title: 'Your Feature',
  description: 'Your description'
}
```

---

### WhyPartnerships

**File**: `src/components/WhyPartnerships.jsx`

**Purpose**: Explains partnership philosophy

**Data Structure**:
```jsx
const reasons = [
  {
    number: '1',
    gradient: 'from-hector-blue to-cyan-400',
    title: 'Reason title',
    description: 'Detailed explanation'
  }
];
```

**Features**:
- 4 numbered cards in 2x2 grid
- Gradient number badges
- Responsive layout

---

### WhoCanJoin

**File**: `src/components/WhoCanJoin.jsx`

**Purpose**: Defines target audience personas

**Data Structure**:
```jsx
const profiles = [
  {
    icon: 'fa-icon-name',
    gradient: 'from-color to-color',
    title: 'Profile Name',
    description: 'Profile description'
  }
];
```

**Features**:
- 4-column profile cards
- Centered icons and text
- Hover lift effect

**Target Profiles**:
1. Independent Freelancers
2. Ex-Amazon Employees
3. Financial Specialists
4. Compliance Consultants

---

### CommissionValue

**File**: `src/components/CommissionValue.jsx`

**Purpose**: Explains high commission structure (45-90%)

**Features**:
- Full-width gradient background
- 3-column value propositions
- Stats banner (retention, ad spend)
- White CTA button on gradient

**Styling**:
- Uses `bg-gradient-to-br from-hector-blue via-hector-purple to-hector-pink`
- White text with opacity variations
- Backdrop blur effects

---

### Objections

**File**: `src/components/Objections.jsx`

**Purpose**: Addresses common concerns upfront

**Data Structure**:
```jsx
const objections = [
  {
    question: 'Concern statement',
    answer: [
      'Paragraph 1',
      'Paragraph 2',
      'Paragraph 3 (optional)'
    ]
  }
];
```

**Features**:
- 4 objection cards
- Multi-paragraph answers
- Left border hover effect
- Last paragraph styling (if 3+ paragraphs)

**Objections Covered**:
1. Product reliability
2. Network size concerns
3. Commission payout worries
4. Price increase fears

---

### Features

**File**: `src/components/Features.jsx`

**Purpose**: Lists affiliate program benefits

**Data Structure**:
```jsx
const features = [
  {
    icon: 'fa-icon',
    gradient: 'from-color to-color',
    title: 'Feature Name',
    description: 'Short description'
  }
];
```

**Features**:
- 4-column grid (8 features)
- Small icon containers
- Compact text
- Border-top hover effect

**Feature List**:
1. Custom Dashboard
2. Unique Referral Link
3. Marketing Assets
4. Direct Team Access
5. Dedicated Manager
6. Early Feature Access
7. Co-Marketing
8. No Approval Process

---

### HowItWorks

**File**: `src/components/HowItWorks.jsx`

**Purpose**: Step-by-step process guide

**Data Structure**:
```jsx
const steps = [
  {
    number: '01',
    gradient: 'from-color to-color',
    title: 'Step Title',
    description: 'Step description',
    note: 'Optional note' // or null
  }
];
```

**Features**:
- 4-step vertical timeline
- Gradient connector lines
- Number badges
- Optional notes in purple

**Steps**:
1. Apply Online (5 min)
2. Get Affiliate Link
3. Refer Brands
4. Earn Commission

---

### CommissionStick

**File**: `src/components/CommissionStick.jsx`

**Purpose**: Trust proof for commission reliability

**Features**:
- 3-column reason cards
- Centered icons
- Short, impactful copy

**Reasons**:
1. 94% Retention
2. No Churn Clawbacks
3. Reliable Payouts

---

### Testimonials

**File**: `src/components/Testimonials.jsx`

**Purpose**: Social proof from real customers

**Data Structure**:
```jsx
const testimonials = [
  {
    initial: 'P',
    gradient: 'from-color to-color',
    name: 'Full Name',
    title: 'Title - Company',
    text: 'Testimonial text with metrics'
  }
];
```

**Features**:
- 3-column testimonial cards
- Avatar with initials
- 5-star ratings
- Highlighted metrics in text

**Adding New Testimonial**:
```jsx
{
  initial: 'X',
  gradient: 'from-blue-400 to-indigo-400',
  name: 'John Doe',
  title: 'CEO - Company Name',
  text: 'Your testimonial text here with specific results.'
}
```

---

### FAQ

**File**: `src/components/FAQ.jsx`

**Purpose**: Comprehensive question & answer section

**State**:
- `activeIndex` - Tracks which FAQ is expanded

**Data Structure**:
```jsx
const faqs = [
  {
    question: "Question text?",
    answer: "Answer text."
  }
];
```

**Features**:
- Accordion-style expand/collapse
- Click to toggle
- Animated chevron icon
- Max-height animation

**Interaction**:
```jsx
const toggleFAQ = (index) => {
  setActiveIndex(activeIndex === index ? null : index);
};
```

**Adding New Question**:
```jsx
{
  question: "Your new question?",
  answer: "Your detailed answer here."
}
```

---

### FinalCTA

**File**: `src/components/FinalCTA.jsx`

**Purpose**: Strong closing call-to-action

**Features**:
- Full-width gradient background
- Large bold headline
- White CTA button (inverted colors)
- FOMO messaging

**Styling**:
- Same gradient as CommissionValue
- Centered content
- Maximum impact messaging

---

### Footer

**File**: `src/components/Footer.jsx`

**Purpose**: Site footer with links and contact

**Features**:
- 4-column grid layout
- Quick links (smooth scroll)
- Resource links
- Contact information
- Copyright notice

**Sections**:
1. Brand + tagline
2. Quick Links
3. Resources
4. Contact

**Customization**:
```jsx
// Add new footer link
<li>
  <button onClick={() => scrollToSection('section-id')}>
    New Link
  </button>
</li>
```

---

### ScrollToTop

**File**: `src/components/ScrollToTop.jsx`

**Purpose**: Floating button to scroll to page top

**State**:
- `isVisible` - Shows/hides based on scroll position

**Features**:
- Appears after 500px scroll
- Fixed bottom-right position
- Gradient background
- Smooth scroll animation

**Threshold Adjustment**:
```jsx
if (window.pageYOffset > 300) { // Change 300 to desired value
  setIsVisible(true);
}
```

---

## 🎨 Common Patterns

### Button Styles

**Primary CTA**:
```jsx
<button className="cta-button px-8 py-4 rounded-xl font-semibold text-white text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
  Button Text
</button>
```

**Secondary CTA**:
```jsx
<button className="bg-white text-hector-blue px-8 py-4 rounded-xl font-bold text-xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-2 transition-all duration-300">
  Button Text
</button>
```

### Section Layout

```jsx
<section id="section-id" className="py-20 bg-white">
  <div className="container mx-auto px-6">
    {/* Centered header */}
    <div className="text-center max-w-4xl mx-auto mb-16">
      <h2 className="text-4xl lg:text-5xl font-bold text-hector-black mb-6">
        Section Title
      </h2>
      <p className="text-xl text-hector-dark-grey">
        Section description
      </p>
    </div>
    
    {/* Content */}
    <div className="grid md:grid-cols-2 gap-8">
      {/* Cards or content */}
    </div>
    
    {/* CTA */}
    <div className="text-center mt-12">
      <button className="cta-button...">CTA Text</button>
    </div>
  </div>
</section>
```

### Card Pattern

```jsx
<div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
  {/* Icon */}
  <div className="w-12 h-12 bg-gradient-to-br from-hector-blue to-cyan-400 rounded-xl flex items-center justify-center mb-4">
    <i className="fas fa-icon text-white text-xl"></i>
  </div>
  
  {/* Content */}
  <h3 className="text-xl font-bold text-hector-black mb-3">Title</h3>
  <p className="text-gray-600 leading-relaxed">Description</p>
</div>
```

---

## 🔧 Customization Tips

### Changing Component Order

In `App.jsx`:
```jsx
<main>
  <Hero />
  <Benefits />
  {/* Reorder or add components here */}
  <NewComponent />
  <FAQ />
</main>
```

### Adding New Section

1. Create component file
2. Import in App.jsx
3. Add to JSX tree
4. Update navigation links

### Modifying Animations

In `src/index.css`:
```css
/* Adjust animation duration */
.feature-card {
  @apply transition-all duration-500; /* Change 500 to desired ms */
}
```

---

## 📱 Responsive Behavior

All components use responsive Tailwind classes:

- `md:` - Tablet (768px+)
- `lg:` - Desktop (1024px+)
- Grid columns adapt automatically
- Mobile: Stack vertically
- Desktop: Multi-column layouts

---

## 🎯 Best Practices

1. **Keep components focused** - One responsibility per component
2. **Use data arrays** - Easy to add/remove items
3. **Consistent styling** - Follow existing patterns
4. **Accessibility** - Include ARIA labels
5. **Mobile-first** - Design for mobile, enhance for desktop

---

**Happy customizing! 🚀**
