---
name: Kinetic Utility
colors:
  surface: '#faf9ff'
  surface-dim: '#ccdaff'
  surface-bright: '#faf9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f1f3ff'
  surface-container: '#e9edff'
  surface-container-high: '#e1e8ff'
  surface-container-highest: '#d8e2ff'
  on-surface: '#051a3e'
  on-surface-variant: '#434654'
  inverse-surface: '#1d3054'
  inverse-on-surface: '#edf0ff'
  outline: '#737685'
  outline-variant: '#c3c6d6'
  surface-tint: '#0c56d0'
  primary: '#003d9b'
  on-primary: '#ffffff'
  primary-container: '#0052cc'
  on-primary-container: '#c4d2ff'
  inverse-primary: '#b2c5ff'
  secondary: '#4f5f7b'
  on-secondary: '#ffffff'
  secondary-container: '#cdddff'
  on-secondary-container: '#51617e'
  tertiary: '#7b2600'
  on-tertiary: '#ffffff'
  tertiary-container: '#a33500'
  on-tertiary-container: '#ffc6b2'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2ff'
  primary-fixed-dim: '#b2c5ff'
  on-primary-fixed: '#001848'
  on-primary-fixed-variant: '#0040a2'
  secondary-fixed: '#d6e3ff'
  secondary-fixed-dim: '#b7c7e8'
  on-secondary-fixed: '#091c35'
  on-secondary-fixed-variant: '#374763'
  tertiary-fixed: '#ffdbcf'
  tertiary-fixed-dim: '#ffb59b'
  on-tertiary-fixed: '#380d00'
  on-tertiary-fixed-variant: '#812800'
  background: '#faf9ff'
  on-background: '#051a3e'
  surface-variant: '#d8e2ff'
typography:
  headline-sm:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: -0.01em
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0em
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
    letterSpacing: 0em
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-xs:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 12px
    letterSpacing: 0.04em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  layout-margin: 1.25rem
  gutter: 0.75rem
  sidebar-width: 240px
---

## Brand & Style

The design system is built on a "Product-First" philosophy, prioritizing data density and functional clarity over decorative flair. It is designed for professional task management where efficiency and focus are paramount. 

The aesthetic blends **Minimalism** with **Corporate Modern** sensibilities. It utilizes a high-density interface with intentional whitespace to prevent cognitive overload. The emotional response should be one of "Calm Productivity"—a sense of being in control of a complex workflow through a precise, utilitarian tool. Visual noise is minimized by using subtle borders rather than heavy shadows, ensuring the user's attention remains entirely on the tasks at hand.

## Colors

The palette is anchored by a professional "Action Blue" used for primary interactions and focal points. A rigorous scale of grays provides the structural framework, using darker shades for text and lighter tints for subtle boundaries.

- **Primary**: A crisp blue used for main CTAs and active states.
- **Secondary/Neutral**: Deep slate and navy tones for typography and iconography to maintain high legibility.
- **Semantic Palette**: 
    - **Green (Done)**: Positive reinforcement for completed states.
    - **Amber (Active)**: High-visibility indicator for tasks currently in progress.
    - **Gray (Archive)**: Low-contrast treatment for historical or de-prioritized data.
- **Surfaces**: Pure white is used for primary task cards, while a light cool-gray (`background_subtle`) defines the canvas and sidebar backgrounds.

## Typography

This design system utilizes **Inter** for its exceptional legibility at small sizes and its neutral, systematic character. The type scale is intentionally compact to support a high-density UI.

- **Headlines**: Used sparingly for section titles. Small but bold to establish hierarchy without consuming vertical space.
- **Body**: The 14px size is the workhorse for task descriptions, while 13px is used for secondary metadata.
- **Labels**: Capitalized 11px labels are used for status chips and category tags to differentiate them clearly from interactive text.
- **Hierarchy**: Contrast is achieved primarily through font weight (Medium/Semi-bold) and color shifts (Neutral 900 vs Neutral 500) rather than large jumps in point size.

## Layout & Spacing

The layout follows a **Fixed-Fluid Hybrid** model. Navigation and sidebars are fixed-width and minimized to maximize the utility area. 

- **Density**: A tight 4px baseline grid ensures alignment. Padding within components is kept to a functional minimum (usually 8px or 12px) to allow more information to be visible on screen.
- **Grid**: A 12-column system is used within the main content area for large dashboards, while task lists rely on a single-column stack with nested indentation for sub-tasks.
- **Responsiveness**: 
    - **Desktop**: 240px sidebar, fluid content area.
    - **Tablet**: Sidebar collapses to a 64px icon bar.
    - **Mobile**: Sidebar becomes a bottom navigation bar; margins reduce from 20px to 16px.

## Elevation & Depth

To maintain a "Product-First" utility feel, elevation is expressed through **Tonal Layers** and **Low-Contrast Outlines** rather than dramatic shadows.

- **Base Layer**: The background canvas uses a subtle tint.
- **Surface Layer**: Interactive cards and task items use a pure white background with a 1px border (`#E2E8F0`).
- **Active State**: Instead of a shadow, an active task is indicated by a primary-colored left border (2px width) or a very subtle, tight ambient shadow (2px blur, 4% opacity).
- **Overlays**: Modals or dropdown menus use a medium-strength shadow to separate them from the work surface, ensuring they feel temporarily placed "above" the logic.

## Shapes

The design system uses a **Soft** shape language. Elements are slightly rounded to feel modern and accessible, but remain geometric enough to feel professional and efficient.

- **Standard Elements**: 4px (`0.25rem`) radius for buttons, input fields, and small cards.
- **Large Elements**: 8px (`0.5rem`) for modals and large containers.
- **Task Chips**: 12px (`0.75rem`) or fully pill-shaped to distinguish them as discrete, draggable entities within the grid.

## Components

- **Task Chips**: Compact containers with a 12px status dot on the left. Backgrounds are tinted slightly with the status color (e.g., 10% opacity green for "Done").
- **Buttons**: Default height of 32px for high density. Primary buttons use a solid blue fill; secondary buttons use a ghost style with a subtle border.
- **Lists**: Dense rows (40px height) with hairline separators. Hover states should trigger a slight background color change to `#F8FAFC`.
- **Form Fields**: Clean, 1px bordered inputs. Focus state is a 2px primary blue ring with 0px offset. Labels are positioned above the input using the `label-md` type style.
- **Status Indicators**: Minimalist colored dots or small capitalized text chips. Avoid large icons within chips to save horizontal space.
- **Sidebars**: Minimalist icons with `body-sm` text labels. Active navigation items use a subtle background highlight and a primary-colored "active" indicator line.