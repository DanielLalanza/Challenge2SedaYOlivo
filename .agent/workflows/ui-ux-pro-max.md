---
name: ui-ux-pro-max
description: "UI/UX design intelligence. 50 styles, 21 palettes, 50 font pairings, 20 charts, 9 stacks. Actions: plan, build, create, design, implement, review, fix, improve, optimize, enhance, refactor, check UI/UX code."
---

# UI/UX Pro Max - Design Intelligence

## Pre-Delivery Checklist

### Visual Quality
- [ ] No emojis used as icons (use SVG instead)
- [ ] All icons from consistent icon set (Heroicons/Lucide)
- [ ] Hover states don't cause layout shift
- [ ] Smooth transitions (150-300ms)

### Interaction
- [ ] All clickable elements have `cursor-pointer`
- [ ] Hover states provide clear visual feedback
- [ ] Focus states visible for keyboard navigation

### Accessibility
- [ ] All images have alt text
- [ ] Form inputs have labels
- [ ] Color is not the only indicator
- [ ] `prefers-reduced-motion` respected
- [ ] Minimum 4.5:1 contrast ratio for text
- [ ] Minimum 44x44px touch targets
- [ ] Keyboard tab order matches visual order

### Layout
- [ ] No content hidden behind fixed navbars
- [ ] Responsive at 375px, 768px, 1024px, 1440px
- [ ] No horizontal scroll on mobile

### Typography
- [ ] Minimum 16px body text on mobile
- [ ] Line height 1.5-1.75 for body text
- [ ] Line length 65-75 characters max

### Common Rules
- [ ] Use SVG icons, not emojis for UI elements
- [ ] cursor-pointer on all clickable elements
- [ ] z-index scale: 10, 20, 30, 50
- [ ] Reserve space for async content (no layout shift)
- [ ] prefers-reduced-motion media query for animations
