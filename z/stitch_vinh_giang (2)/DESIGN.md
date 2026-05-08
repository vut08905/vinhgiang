---
name: WMS Vĩnh Giang
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#45474c'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#75777d'
  outline-variant: '#c5c6cd'
  surface-tint: '#545f73'
  primary: '#091426'
  on-primary: '#ffffff'
  primary-container: '#1e293b'
  on-primary-container: '#8590a6'
  inverse-primary: '#bcc7de'
  secondary: '#0058be'
  on-secondary: '#ffffff'
  secondary-container: '#2170e4'
  on-secondary-container: '#fefcff'
  tertiary: '#00190e'
  on-tertiary: '#ffffff'
  tertiary-container: '#00301e'
  on-tertiary-container: '#00a472'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d8e3fb'
  primary-fixed-dim: '#bcc7de'
  on-primary-fixed: '#111c2d'
  on-primary-fixed-variant: '#3c475a'
  secondary-fixed: '#d8e2ff'
  secondary-fixed-dim: '#adc6ff'
  on-secondary-fixed: '#001a42'
  on-secondary-fixed-variant: '#004395'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  h1:
    fontFamily: Inter
    fontSize: 30px
    fontWeight: '700'
    lineHeight: 38px
    letterSpacing: -0.02em
  h2:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  h3:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  data-mono:
    fontFamily: ui-monospace
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  gutter: 20px
  margin: 24px
---

## Brand & Style
The brand personality is anchored in **Operational Precision** and **Reliability**. As a warehouse management system, the interface must feel like a high-performance tool that reduces cognitive load while managing complex logistics. The aesthetic is **Corporate / Modern**, prioritizing structural clarity and high data density without feeling cluttered. 

The design system employs a "quiet" interface approach, where the chrome of the application recedes into the background, allowing critical inventory data and status alerts to command attention. The emotional response should be one of control, efficiency, and industrial-grade stability.

## Colors
The palette is designed to create a clear functional distinction between navigation and workspace. 

*   **Primary (Slate/Navy):** Reserved for the global sidebar and structural navigation, providing a grounded, authoritative frame.
*   **Action (Blue):** Used for primary calls-to-action, active states, and interactive elements.
*   **Semantic (Emerald, Amber, Red):** Used strictly for status communication. Emerald signifies successful stock-ins or healthy inventory levels, while Red is reserved for stock-outs or urgent shipping delays.
*   **Neutral (Light Gray):** The main canvas color, providing a soft contrast against white cards to define the workspace layers.

## Typography
The system utilizes **Inter** for its exceptional legibility in data-heavy environments. The hierarchy is optimized for scanning:

1.  **Headlines:** Used for page titles and section headers to provide immediate context.
2.  **Body Text:** `body-md` (14px) is the standard for form labels and table content to maximize information density.
3.  **Labels:** Uppercase labels with slight tracking are used for table headers and category tags to differentiate them from dynamic data.
4.  **Monospace:** For SKU numbers, tracking IDs, and quantities, a tabular-width font is recommended to ensure vertical alignment in lists.

## Layout & Spacing
This design system employs a **Fluid Grid** architecture to accommodate wide-screen industrial monitors and tablet-based floor management.

*   **Grid:** A 12-column system with a 20px gutter allows for flexible dashboard layouts (e.g., 3-column metric cards or 2-column chart/table splits).
*   **Rhythm:** A 4px baseline grid ensures consistent vertical alignment.
*   **Margins:** Main content areas maintain a 24px outer margin to provide visual breathing room from the dark sidebar.
*   **Density:** For data tables, a "compact" mode (8px padding) and a "comfortable" mode (16px padding) should be available to the user.

## Elevation & Depth
Depth is conveyed through **Tonal Layering** and **Ambient Shadows**. This design system avoids heavy shadows to maintain a clean, professional look.

*   **Level 0 (Base):** The #f8fafc background.
*   **Level 1 (Cards):** White (#ffffff) surfaces with a subtle 1px border (#e2e8f0) and a soft, low-opacity shadow (0 1px 3px rgba(0,0,0,0.1)).
*   **Level 2 (Overlays):** Modals and dropdowns use a more pronounced shadow (0 10px 15px rgba(0,0,0,0.1)) to indicate focus and separation from the grid.
*   **Sidebar:** Uses a flat, dark treatment to distinguish it as a fixed navigation anchor.

## Shapes
The shape language is defined as **Rounded**, striking a balance between modern friendliness and professional structure.

*   **Standard Elements:** Buttons, input fields, and small cards use a 0.5rem (8px) radius.
*   **Large Containers:** Main dashboard sections and large cards use a 1rem (16px) radius to soften the high-density layout.
*   **Indicators:** Status badges and chips utilize a fully pill-shaped (9999px) radius to distinguish them from interactive buttons.

## Components
Consistent component styling ensures the WMS remains predictable and easy to learn:

*   **Cards:** The primary container. Every card must have a white background, 1px border, and a 16px padding. Titles within cards should be `h3` or `label-md`.
*   **Buttons:** 
    *   *Primary:* Solid Blue (#3b82f6) with white text.
    *   *Secondary:* Ghost style with Blue outline or Slate text for neutral actions.
*   **Data Tables:** The core of the system. Rows should have a subtle hover state (#f1f5f9). Use `data-mono` for numeric values to ensure ease of comparison.
*   **Inputs:** Fields should have a white background with a Slate-200 border. On focus, the border transitions to Blue-500 with a subtle glow.
*   **Status Badges:** Use light background tints of the semantic colors (e.g., Emerald-100 background with Emerald-700 text) for readability.
*   **Inventory Chips:** Small, non-interactive tags used for warehouse zones or product categories, using Slate-100 backgrounds.