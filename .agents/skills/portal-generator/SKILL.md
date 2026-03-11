---
name: Portal Generator
description: A blueprint for creating advisor/sales portals based on the high-end architectural style of Juanita Bonita.
---

# Portal Generator Skill

This skill allows you to replicate and adapt the architecture, UI components, and business logic of the "Juanita Bonita" portal for any other company.

## 🚀 Workflow

### Phase 1: Brand Discovery & Requirements
Before writing any code, ask the user the following **Discovery Questions**:

1.  **Company Identity**: What is the name of the company and what is its primary business (e.g., direct sales, B2B services, retail)?
2.  **Brand Aesthetics**: 
    *   What are the primary and secondary brand colors (HEX codes if possible)?
    *   What is the desired "vibe" (e.g., Elegant/Premium, Tech/Modern, Playful/Energetic)?
3.  **Core Modules**: Which modules from the original portal should be replicated?
    *   `Dashboard` (Sales summary, quick actions)
    *   `Order Entry` (Rapid product entry by ID)
    *   `Catalog` (Visual product browse)
    *   `Points/Rewards` (Loyalty program)
    *   `My Account` (Profile and personal data)
4.  **Target Users**: Who will use this portal (e.g., independent advisors, corporate clients, internal employees)?
5.  **Branding Assets**: Do you have a logo URL or specific typography preferences?

### Phase 2: Project Scaffolding
Initialize the project structure using the baseline architecture:
- **Core**: Vite + Vue 3 + Tailwind CSS.
- **State**: Pinia (Setup Store style).
- **Styling**: Card-based layouts with `rounded-[2.5rem]`, glassmorphism effects, and premium animations.

### Phase 3: Brand Injection
Update the following files to match the new branding:
- `tailwind.config.js`: Define the color palette (primary, secondary, accent).
- `MegaMenu.vue`: Update logo, company name, and colors.
- `SidebarMenu.vue`: Update branding and navigation items.

### Phase 4: Data Layer
Customize `src/data/products.js` or external API connectors to reflect the new company's product catalog.

## 🛠️ Design System Rules
To maintain the "Perfect" quality of the original project, follow these guidelines:
- **Layout**: Use large, soft rounded corners (`rounded-[2.5rem]`) for main containers.
- **Micro-animations**: Implement `animate-in`, `slide-in-from-right`, and `fade-in` for all page transitions.
- **Typography**: Use high-contrast headers (e.g., `font-black`, `tracking-tight`).
- **Visual Depth**: Use subtle shadows (`shadow-sm` or `shadow-xl` for overlays) and `backdrop-blur-md` for floating elements.

## 📋 Configuration Schema
Use the `resources/portal-config.json` template to define the portal's identity.
