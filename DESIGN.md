---
name: Aura Narrative
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#393939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#d0c5af'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#99907c'
  outline-variant: '#4d4635'
  surface-tint: '#e9c349'
  primary: '#f2ca50'
  on-primary: '#3c2f00'
  primary-container: '#d4af37'
  on-primary-container: '#554300'
  inverse-primary: '#735c00'
  secondary: '#d7c4a5'
  on-secondary: '#3a2f19'
  secondary-container: '#55472f'
  on-secondary-container: '#c9b697'
  tertiary: '#e0cca6'
  on-tertiary: '#3a2f14'
  tertiary-container: '#c3b18c'
  on-tertiary-container: '#504427'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffe088'
  primary-fixed-dim: '#e9c349'
  on-primary-fixed: '#241a00'
  on-primary-fixed-variant: '#574500'
  secondary-fixed: '#f4e0bf'
  secondary-fixed-dim: '#d7c4a5'
  on-secondary-fixed: '#241a06'
  on-secondary-fixed-variant: '#52452d'
  tertiary-fixed: '#f4e0b9'
  tertiary-fixed-dim: '#d7c49f'
  on-tertiary-fixed: '#241a03'
  on-tertiary-fixed-variant: '#524528'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-lg:
    fontFamily: Bodoni Moda
    fontSize: 64px
    fontWeight: '400'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Bodoni Moda
    fontSize: 40px
    fontWeight: '400'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Bodoni Moda
    fontSize: 32px
    fontWeight: '400'
    lineHeight: '1.3'
    letterSpacing: 0em
  headline-sm:
    fontFamily: Bodoni Moda
    fontSize: 24px
    fontWeight: '400'
    lineHeight: '1.4'
    letterSpacing: 0.02em
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '300'
    lineHeight: '1.6'
    letterSpacing: 0.01em
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: 0.01em
  label-caps:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.15em
spacing:
  margin-desktop: 80px
  margin-mobile: 24px
  gutter: 32px
  section-gap: 160px
  element-gap: 24px
---

## Brand & Style

The brand identity is rooted in the concept of "discreet luxury"—an aesthetic that values silence over noise, and quality over quantity. It is designed to evoke the atmosphere of a high-end boutique hotel or a contemporary art gallery, where the content (the interior design work) is given the space to breathe and be admired.

The design style is a blend of **Minimalism** and **Modern Architectural** aesthetics. It utilizes extreme whitespace to create a sense of exclusivity and calm. Transitions are intentional and slow, mimicking the experience of walking through a curated space. This design system avoids all trends of "loud" UI, opting instead for a timeless, structured, and sophisticated visual language that appeals to high-net-worth clients who appreciate nuance and heritage.

## Colors

The palette is strictly dark-mode by default to create a sense of enclosure and intimacy. The foundation is built on "Onyx" for deep backgrounds and "Charcoal" for secondary surfaces, providing a rich, non-pure-black canvas that feels more organic and expensive.

Accents are used with extreme restraint. "Refined Gold" is reserved for high-level calls to action and critical brand moments. "Champagne" acts as the primary text color for high-contrast headings, while "Muted Brass" is used for subtle borders, icons, and secondary interactive states. There are no vibrant or "digital" colors; every hue is selected to mimic natural materials like stone, metal, and shadow.

## Typography

The typography strategy relies on a dramatic contrast between heritage and modernism. 

**Bodoni Moda** is the headline typeface. Its high contrast between thick and thin strokes conveys the "fashion-forward" and "heritage" aspects of high-end design. It should be used for all major section headings and display text, often set with slight negative letter-spacing in larger sizes to increase the feeling of elegance.

**Hanken Grotesk** serves as the functional counterpart. It is a clean, architectural sans-serif that provides exceptional legibility without drawing attention away from the photography. Body text should be set with generous line-height to maintain the airy, gallery-like feel. 

Small labels and navigational elements use **Hanken Grotesk** in uppercase with wide letter-spacing to mimic the look of architectural blueprints or gallery plaques.

## Layout & Spacing

This design system employs a **Fixed Grid** model for desktop, centered within the viewport to create an intentional "framed" look. The layout is characterized by "Generous Whitespace"—margins are significantly larger than industry standards to signal that the brand is not rushed for space.

A 12-column grid is used for desktop (max-width 1440px), but content is often offset or asymmetrical to create visual interest reminiscent of a modern floor plan. Sections are separated by massive vertical gaps (160px+) to ensure each project or service is viewed in isolation. On mobile, the system collapses to a 4-column grid with a 24px safe-margin, maintaining the vertical breathing room between elements.

## Elevation & Depth

To maintain the "discreet" nature of the brand, this design system avoids heavy shadows or traditional material elevation. Instead, depth is achieved through **Tonal Layers** and **Low-Contrast Outlines**.

1.  **Base Layer:** Onyx (#0F0F0F) - The primary canvas.
2.  **Surface Layer:** Charcoal (#1A1A1A) - Used for cards or inset sections, creating a subtle lift.
3.  **Borders:** Rather than shadows, elements are defined by 1px solid borders in Muted Brass at 20% opacity. This creates a "technical drawing" feel.
4.  **Glassmorphism:** For overlays like navigation bars or lightboxes, a heavy backdrop blur (20px+) is used with a slate-tinted semi-transparent fill to maintain focus on the spatial depth.

## Shapes

The shape language is strictly **Sharp (0px)**. In the context of high-end interior design and architecture, sharp corners represent precision, structural integrity, and a minimalist aesthetic. 

The only exception to this rule is the use of circular elements for specific interactive "beacons" (like a play button or a scroll-down indicator), which should be perfect circles to contrast against the rigid, rectangular layout of the grid. Images should always be sharp-edged, appearing like framed photographs on a gallery wall.

## Components

### Buttons
Primary buttons are ghost-style with a 1px Gold border and a subtle Gold text. On hover, the background fills with a very faint Gold tint (5% opacity), and the border glow subtly increases. The transition should be long (400ms+) and smooth.

### Input Fields
Fields consist of a single bottom border in Muted Brass. Labels sit above the line in uppercase Hanken Grotesk. The focus state animates the bottom border to a brighter Gold.

### Cards
Cards do not use shadows. They are defined by their background color (Charcoal) or a subtle 1px border. Photography within cards should have a slight "zoom-in" hover effect to add a sense of life to the static layout.

### Navigation
The navigation should be minimalist, often hidden behind a "Menu" label or a refined two-line hamburger icon. When active, it should occupy the full screen with large-scale Bodoni Moda links, emphasizing the editorial feel of the site.

### Smooth Transitions
All page entries should utilize a "fade and slide up" motion. This design system treats every interaction as a transition between rooms in a high-end estate.